# frozen_string_literal: true

require "open3"

# Keep the normal Jekyll build/serve commands: index the final HTML after every
# write, including rebuilds while serving. Search failures fail the build too.
Jekyll::Hooks.register :site, :post_write do |site|
  next unless site.config["search"] == true

  script = File.join(site.source, "scripts", "build-search.mjs")
  unless File.file?(script)
    raise Jekyll::Errors::FatalException,
          "Pagefind search indexing script is missing: #{script}"
  end

  begin
    stdout, stderr, status = Open3.capture3(
      "node", script, File.expand_path(site.dest), site.config["baseurl"].to_s,
      :chdir => site.source
    )
  rescue Errno::ENOENT
    raise Jekyll::Errors::FatalException,
          "Pagefind search requires Node.js 18 or newer on PATH. Install Node.js, run npm ci in the site source directory, then rebuild."
  rescue SystemCallError => error
    raise Jekyll::Errors::FatalException,
          "Could not start Pagefind search indexing: #{error.message}"
  end

  unless status.success?
    details = [stdout, stderr].reject(&:empty?).join("\n").strip
    code = status.exitstatus || "terminated"
    raise Jekyll::Errors::FatalException,
          "Pagefind search indexing failed (exit #{code}). #{details}"
  end

  stdout.each_line do |line|
    Jekyll.logger.info "Pagefind:", line.strip.sub(/\A\[Pagefind\]\s*/, "")
  end
  stderr.each_line do |line|
    Jekyll.logger.warn "Pagefind:", line.strip
  end
end
