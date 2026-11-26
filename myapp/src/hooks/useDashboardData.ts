import { useState, useEffect } from 'react';
import dashboardConfig from '../data/DashboardData.json';

interface DashboardData {
  [key: string]: string | number | null;
}

interface UseDashboardDataReturn {
  data: DashboardData;
  loading: boolean;
  error: string | null;
}

const useDashboardData = (): UseDashboardDataReturn => {
  const [data, setData] = useState<DashboardData>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const entries = Object.entries(dashboardConfig);
        const promises = entries.map(async ([key, url]) => {
          try {
            const response = await fetch(url);
            if (!response.ok) {
              throw new Error(`Failed to fetch ${key}`);
            }
            const result = await response.json();
            return [key, result.value !== undefined ? result.value : result];
          } catch (err) {
            console.error(`Error fetching ${key}:`, err);
            return [key, 'N/A']; 
          }
        });

        const results = await Promise.all(promises);
        
        const dataObject: DashboardData = {};
        results.forEach(([key, value]) => {
          dataObject[key] = value;
        });

        setData(dataObject);
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
};

export default useDashboardData;