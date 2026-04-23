// location/useLocation.ts

import {useState, useCallback} from 'react';
import Geolocation from 'react-native-geolocation-service';
import {Platform, PermissionsAndroid} from 'react-native';

interface Coords {
  latitude: number;
  longitude: number;
}

interface UseLocationResult {
  coords: Coords | null;
  locationError: string | null;
  isAuthorized: boolean;
  requestPermission: () => Promise<void>;
  startWatching: () => void;
  stopWatching: () => void;
}

export function useLocation(): UseLocationResult {
  const [coords, setCoords] = useState<Coords | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [watchId, setWatchId] = useState<number | null>(null);

  const requestPermission = useCallback(async () => {
    if (Platform.OS === 'ios') {
      const status = await Geolocation.requestAuthorization('whenInUse');
      const granted = status === 'granted';
      setIsAuthorized(granted);
      if (!granted) {
        setLocationError('Permissão de localização negada.');
      }
    } else {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );
      const authorized = granted === PermissionsAndroid.RESULTS.GRANTED;
      setIsAuthorized(authorized);
      if (!authorized) {
        setLocationError('Permissão de localização negada.');
      }
    }
  }, []);

  const startWatching = useCallback(() => {
    const id = Geolocation.watchPosition(
      position => {
        setCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setLocationError(null);
      },
      error => {
        setLocationError(error.message);
      },
      {
        enableHighAccuracy: false,
        distanceFilter: 100,
        interval: 10000,
        fastestInterval: 5000,
      },
    );
    setWatchId(id);
  }, []);

  const stopWatching = useCallback(() => {
    if (watchId !== null) {
      Geolocation.clearWatch(watchId);
      setWatchId(null);
    }
  }, [watchId]);

  return {coords, locationError, isAuthorized, requestPermission, startWatching, stopWatching};
}
