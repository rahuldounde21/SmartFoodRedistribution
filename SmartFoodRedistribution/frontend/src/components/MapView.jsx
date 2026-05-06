import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { createGoogleMapsLink } from '../utils/location';

const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const viewerIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
  className: 'hue-rotate-[140deg]',
});

L.Marker.prototype.options.icon = defaultIcon;

const MapView = ({ items, viewerLocation }) => {
  const center = viewerLocation
    ? [viewerLocation.latitude, viewerLocation.longitude]
    : items?.length
    ? [items[0].location.latitude, items[0].location.longitude]
    : [20.5937, 78.9629];

  return (
    <div className="rounded-3xl overflow-hidden shadow-soft bg-white">
      <MapContainer center={center} zoom={5} scrollWheelZoom={false} className="min-h-[18rem]">
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {viewerLocation && (
          <Marker position={[viewerLocation.latitude, viewerLocation.longitude]} icon={viewerIcon}>
            <Popup>Your current location</Popup>
          </Marker>
        )}
        {items?.map((item) => (
          <Marker
            key={item._id}
            position={[item.location.latitude, item.location.longitude]}
          >
            <Popup>
              <strong>{item.foodName}</strong>
              <div>{item.location.address}</div>
              <div>Status: {item.status}</div>
              {typeof item.distanceKm === 'number' && <div>Distance: {item.distanceKm} km</div>}
              <div>
                <a href={createGoogleMapsLink(item.location)} target="_blank" rel="noreferrer">
                  Open in Google Maps
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapView;
