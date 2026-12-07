"""Rebuild visited-country GeoJSON for the interactive map (standard library only).

Natural Earth data: public domain, version 5.1.2. Source and maintenance details
are retained in assets/maps/NOTICE.txt. No projected world-map SVG is generated.
This is a developer maintenance command, not a Jekyll/runtime dependency.
"""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / '.jekyll-cache' / 'travel-geography'
SOURCE = CACHE / 'ne_110m_admin_0_countries-v5.1.2.geojson'
SOURCE_URL = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_110m_admin_0_countries.geojson'
OVERLAY_TARGET = ROOT / 'assets' / 'maps' / 'travel-countries.geojson'
TRAVEL_DATA = ROOT / '_data' / 'travel-map.json'


def round_coordinates(coordinates: list) -> list:
    """Keep GeoJSON's coordinate nesting while avoiding unnecessary precision."""
    if coordinates and isinstance(coordinates[0], (float, int)):
        return [round(value, 4) for value in coordinates[:2]]
    return [round_coordinates(child) for child in coordinates]


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--fetch', action='store_true', help='Download the pinned public-domain source into ignored cache')
    args = parser.parse_args()
    CACHE.mkdir(parents=True, exist_ok=True)
    if args.fetch:
        request = urllib.request.Request(SOURCE_URL, headers={'User-Agent': 'PersonalWebsiteTravelMap/1.0'})
        with urllib.request.urlopen(request, timeout=30) as response:
            SOURCE.write_bytes(response.read())
    if not SOURCE.exists():
        parser.error('Source cache is missing. Run once with --fetch (requires network access).')
    data = json.loads(SOURCE.read_text(encoding='utf-8'))
    visited = {country['code']: country['name'] for country in json.loads(TRAVEL_DATA.read_text(encoding='utf-8'))['countries']}
    overlay = []
    for feature in data['features']:
        properties = feature['properties']
        code = properties.get('ISO_A3')
        if not code or code == '-99':
            code = properties['ADM0_A3']
        if code not in visited:
            continue
        geometry = feature['geometry']
        overlay.append({'type': 'Feature', 'properties': {'code': code, 'name': visited[code]},
                        'geometry': {'type': geometry['type'], 'coordinates': round_coordinates(geometry['coordinates'])}})
    assert len(overlay) == len({feature['properties']['code'] for feature in overlay}), 'Duplicate country codes'
    assert {feature['properties']['code'] for feature in overlay} == set(visited), 'Missing visited-country geometry'
    overlay.sort(key=lambda feature: feature['properties']['code'])
    overlay_content = json.dumps({'type': 'FeatureCollection', 'features': overlay}, ensure_ascii=False, separators=(',', ':')) + '\n'
    OVERLAY_TARGET.parent.mkdir(parents=True, exist_ok=True)
    OVERLAY_TARGET.write_text(overlay_content, encoding='utf-8', newline='\n')
    report = {'sourceURL': SOURCE_URL, 'sourceSHA256': hashlib.sha256(SOURCE.read_bytes()).hexdigest(),
              'overlayCountries': len(overlay), 'overlayBytes': len(overlay_content.encode())}
    (CACHE / 'report.json').write_text(json.dumps(report, indent=2), encoding='utf-8')
    print(json.dumps(report))


if __name__ == '__main__':
    main()
