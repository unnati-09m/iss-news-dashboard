import { useState, useEffect, useRef, useCallback } from 'react';
import { fetchISSLocation, fetchAstronauts } from '../services/api';
import { calculateSpeed } from '../utils/haversine';

const MAX_TRAJECTORY_POINTS = 60; // Keep last 60 positions (~15 min)
const POLL_INTERVAL = 15000; // 15 seconds

export function useISSData() {
  const [position, setPosition] = useState(null);
  const [trajectory, setTrajectory] = useState([]);
  const [speed, setSpeed] = useState(0);
  const [speedHistory, setSpeedHistory] = useState([]);
  const [astronauts, setAstronauts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const prevPositionRef = useRef(null);

  const fetchData = useCallback(async () => {
    try {
      const pos = await fetchISSLocation();
      const currentPos = { lat: pos.lat, lon: pos.lon, timestamp: pos.timestamp };

      // Calculate speed using Haversine formula
      const currentSpeed = calculateSpeed(prevPositionRef.current, currentPos);
      prevPositionRef.current = currentPos;

      setPosition(pos);
      setSpeed(currentSpeed || pos.velocity); // Fallback to API velocity on first fetch

      setTrajectory((prev) => {
        const updated = [...prev, [pos.lat, pos.lon]];
        return updated.slice(-MAX_TRAJECTORY_POINTS);
      });

      setSpeedHistory((prev) => {
        const now = new Date();
        const label = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        const updated = [...prev, { time: label, speed: currentSpeed || pos.velocity }];
        return updated.slice(-20); // Last 20 data points for chart
      });

      setError(null);
    } catch (err) {
      setError('Failed to fetch ISS location. Retrying...');
      console.error('ISS fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchCrew = useCallback(async () => {
    try {
      const crew = await fetchAstronauts();
      setAstronauts(crew);
    } catch (err) {
      console.error('Astronaut fetch error:', err);
    }
  }, []);

  useEffect(() => {
    // Initial fetches
    fetchData();
    fetchCrew();

    // Poll ISS every 15 seconds
    const intervalId = setInterval(fetchData, POLL_INTERVAL);
    return () => clearInterval(intervalId);
  }, [fetchData, fetchCrew]);

  return { position, trajectory, speed, speedHistory, astronauts, loading, error };
}
