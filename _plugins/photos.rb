# frozen_string_literal: true

require "fastimage"
require "shellwords"

module Jekyll
  # Each line is "- filename | optional Markdown caption". An optional
  # "caption: ..." line describes the whole group. See DESIGN_REVIEW.md.
  class PhotosBlock < Liquid::Block
    def initialize(tag_name, markup, parse_context)
      super
      options = Shellwords.split(markup).to_h do |option|
        key, _, value = option.partition("=")
        [key, value]
      end
      @layout = options.fetch("layout", "auto")
      @width = options.fetch("width", "96%")
      @type = options["type"]
      @dark = options["dark"]
      @alt = options["alt"]
      unknown = options.keys - %w[layout width type dark alt]
      invalid("unknown options: #{unknown.join(', ')}") unless unknown.empty?
      invalid("width must be 1% to 100%") unless @width.match?(/\A(?:[1-9]\d?|100)%\z/)
      @partial = Jekyll::Tags::IncludeTag.parse("include", "photo-gallery.html", nil, parse_context)
    end

    def render(context)
      site = context.registers[:site]
      directory = context["page"]["photo_dir"].to_s
      type = @type || context["page"]["photo_type"] || "photo"
      invalid("type must be photo, diagram or tiles") unless %w[photo diagram tiles].include?(type)
      photos = []
      caption = nil
      super.lines.each do |line|
        line = line.strip
        next if line.empty?

        if line.start_with?("- ")
          file, _, description = line.delete_prefix("- ").partition("|")
          photos << photo(site, directory, file.strip, description.strip)
        elsif line.start_with?("caption:") && caption.nil?
          caption = line.delete_prefix("caption:").strip
        else
          invalid("expected '- filename | caption' or one 'caption:' line, got #{line.inspect}")
        end
      end
      invalid("add at least one image") if photos.empty?
      invalid("alt requires exactly one image") if @alt && photos.size != 1
      photos.first["alt"] = @alt if @alt

      # A theme variant is the same logical image, including for focus and the viewer.
      if @dark
        invalid("dark requires exactly one image") unless photos.size == 1
        variant = photo(site, directory, @dark, "")
        invalid("dark image must match the original dimensions") unless
          variant.values_at("width", "height") == photos.first.values_at("width", "height")
        photos.first["dark"] = variant["path"]
      end

      rows = row_sizes(photos).map { |count| photos.shift(count) }
      gallery = { "rows" => rows, "caption" => caption, "width" => @width, "type" => type }
      context.stack("gallery" => gallery) { @partial.render(context) }
    end

    private

    def invalid(message)
      raise Liquid::SyntaxError, "photos: #{message}"
    end

    def photo(site, directory, file, caption)
      # Local source files only. Never ask FastImage to fetch an arbitrary URL.
      path = file.start_with?("/") ? file : File.join("/", directory, file)
      invalid("expected a local image path, got #{file.inspect}") if
        file.empty? || path.start_with?("//") || path.include?("\\") ||
        path.split("/").include?("..") || path.match?(/[:?#]/)
      source = site.in_source_dir(path)
      invalid("file not found: #{path}") unless File.file?(source)
      width, height = File.open(source, "rb") { |io| FastImage.size(io) }
      invalid("cannot determine image dimensions: #{path}") unless width.to_i.positive? && height.to_i.positive?

      { "path" => path, "caption" => caption, "width" => width, "height" => height,
        "ratio" => width.fdiv(height).round(7) }
    end

    def row_sizes(photos)
      n = photos.size
      return Array.new(n, 1) if @layout == "stack"
      unless @layout == "auto"
        sizes = @layout.split("+", -1).map(&:to_i)
        invalid("layout '#{@layout}' must account for all #{n} images") unless
          @layout.match?(/\A[1-9]\d*(?:\+[1-9]\d*)*\z/) && sizes.sum == n
        return sizes
      end

      return [n] if n <= 2
      return [1, 2] if n == 3 && photos.first["ratio"] >= 1.75

      # For equal-height rows, width / height = sum of the image ratios.
      # Find the most even sequence of pairs and triples, avoiding orphan photos.
      cost = Array.new(n + 1, Float::INFINITY)
      cost[n] = 0
      choice = {}
      (n - 2).downto(0) do |i|
        [3, 2].each do |count|
          next if i + count > n

          ratio = photos.slice(i, count).sum { |image| image["ratio"] }
          score = (ratio - 3.5)**2 + cost[i + count]
          next unless score < cost[i]

          cost[i] = score
          choice[i] = count
        end
      end
      sizes = []
      i = 0
      while i < n
        sizes << choice.fetch(i)
        i += sizes.last
      end
      sizes
    end
  end
end

Liquid::Template.register_tag("photos", Jekyll::PhotosBlock)
