'use client';
import React, {useEffect, useRef, useState} from 'react';
import {Add, Subtract} from '@carbon/icons-react';
import type {LayerGroup, Map as LeafletMap} from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {countOpenByWard} from '../lib/route';
import type {Strings} from '../lib/strings';
import type {Complaint, Coordinates, RoutePlan, RouteStop, Ward} from '../types';

// Stores the OpenStreetMap tile URL template.
const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

// Stores the default Jabalpur map center coordinates.
const MAP_CENTER: [number, number] = [23.175, 79.948];

// Stores the initial Leaflet zoom level.
const INITIAL_ZOOM = 12;

// Defines props for HotspotMap.
interface HotspotMapProps {
  readonly complaints: readonly Complaint[];
  readonly depot: Coordinates;
  readonly routePlan: RoutePlan;
  readonly strings: Strings;
  readonly wards: readonly Ward[];
}

// Renders the Leaflet map of Jabalpur wards, depot, and planned truck route.
export function HotspotMap({
  complaints,
  depot,
  routePlan,
  strings,
  wards,
}: HotspotMapProps): React.ReactElement {
  const containerRef: React.MutableRefObject<HTMLDivElement | null> = useRef<HTMLDivElement | null>(
    null,
  );
  const mapRef: React.MutableRefObject<LeafletMap | null> = useRef<LeafletMap | null>(null);
  const layerGroupRef: React.MutableRefObject<LayerGroup | null> = useRef<LayerGroup | null>(null);
  const leafletRef: React.MutableRefObject<typeof import('leaflet') | null> = useRef<
    typeof import('leaflet') | null
  >(null);

  const [isMapReady, setIsMapReady] = useState<boolean>(false);

  // Draws ward markers, the depot square, and the route polyline on the overlay layer.
  function renderOverlays(
    leaflet: typeof import('leaflet'),
    layerGroup: LayerGroup,
    currentWards: readonly Ward[],
    currentDepot: Coordinates,
    currentComplaints: readonly Complaint[],
    currentRoute: RoutePlan,
  ): void {
    layerGroup.clearLayers();
    const openCounts: Map<number, number> = countOpenByWard(currentComplaints);

    if (currentRoute.stops.length > 0) {
      const pathPoints: [number, number][] = [
        [currentDepot.latitude, currentDepot.longitude],
        ...currentRoute.stops.map((stop: RouteStop): [number, number] => [
          stop.ward.latitude,
          stop.ward.longitude,
        ]),
      ];
      leaflet
        .polyline(pathPoints, {
          color: '#6d1a2b',
          opacity: 1,
          weight: 2,
        })
        .addTo(layerGroup);
    }

    const depotIcon: ReturnType<typeof leaflet.divIcon> = leaflet.divIcon({
      className: 'depot-marker',
      html: 'D',
      iconAnchor: [16, 16],
      iconSize: [32, 32],
    });
    leaflet
      .marker([currentDepot.latitude, currentDepot.longitude], {
        icon: depotIcon,
        interactive: false,
        keyboard: false,
      })
      .addTo(layerGroup);

    for (const ward of currentWards) {
      const openCount: number = openCounts.get(ward.id) ?? 0;
      const isLarge: boolean = openCount >= 3;
      const markerClass: string = isLarge
        ? 'ward-marker-high'
        : openCount >= 1
          ? 'ward-marker-low'
          : 'ward-marker-zero';
      const size: number = isLarge ? 32 : 24;
      const half: number = size / 2;
      const wardIcon: ReturnType<typeof leaflet.divIcon> = leaflet.divIcon({
        className: markerClass,
        html: String(ward.id),
        iconAnchor: [half, half],
        iconSize: [size, size],
      });
      leaflet
        .marker([ward.latitude, ward.longitude], {
          icon: wardIcon,
          interactive: false,
          keyboard: false,
        })
        .addTo(layerGroup);
    }
  }

  // Initializes the Leaflet map once on mount and removes it on unmount.
  useEffect((): (() => void) => {
    let isCanceled: boolean = false;

    async function initMap(): Promise<void> {
      if (containerRef.current === null) {
        return;
      }

      const leaflet: typeof import('leaflet') = await import('leaflet');

      if (isCanceled || containerRef.current === null) {
        return;
      }

      const map: LeafletMap = leaflet.map(containerRef.current, {
        attributionControl: false,
        center: MAP_CENTER,
        fadeAnimation: false,
        inertia: false,
        markerZoomAnimation: false,
        scrollWheelZoom: false,
        zoom: INITIAL_ZOOM,
        zoomAnimation: false,
        zoomControl: false,
      });
      leaflet.control.attribution({prefix: false}).addTo(map);
      leaflet
        .tileLayer(TILE_URL, {
          attribution:
            '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
          maxZoom: 19,
        })
        .addTo(map);
      const layerGroup: LayerGroup = leaflet.layerGroup().addTo(map);
      leafletRef.current = leaflet;
      mapRef.current = map;
      layerGroupRef.current = layerGroup;
      setIsMapReady(true);
    }

    void initMap();

    return (): void => {
      isCanceled = true;

      if (mapRef.current !== null) {
        mapRef.current.remove();
        mapRef.current = null;
      }

      layerGroupRef.current = null;
    };
  }, []);

  // Draws markers and route once the map is ready, then again whenever the data changes.
  useEffect((): void => {
    if (!isMapReady || leafletRef.current === null || layerGroupRef.current === null) {
      return;
    }

    renderOverlays(leafletRef.current, layerGroupRef.current, wards, depot, complaints, routePlan);
  }, [complaints, depot, isMapReady, routePlan, wards]);

  return (
    <div className="map-panel">
      <div
        ref={containerRef}
        className="map-canvas"
        role="region"
        aria-label={strings.mapRegionLabel}
      />
      <div className="map-controls">
        <button
          type="button"
          className="secondary icon-only"
          aria-label={strings.zoomInLabel}
          onClick={(): void => {
            mapRef.current?.zoomIn();
          }}
        >
          <Add size={16} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="secondary icon-only"
          aria-label={strings.zoomOutLabel}
          onClick={(): void => {
            mapRef.current?.zoomOut();
          }}
        >
          <Subtract size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
