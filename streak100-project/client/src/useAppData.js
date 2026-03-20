import { useState, useEffect } from 'react';
import { challengesAPI, friendsAPI, messagesAPI, analyticsAPI } from './api.js';

// Hook to load all app data from API
export const useAppData = (user) => {
  const [challenges, setChallenges] = useState([]);
  const [friends, setFriends] = useState([]);
  const [messages, setMessages] = useState({});
  const [dashboard, setDashboard] = useState(null);
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load data when user logs in
  useEffect(() => {
    if (!user || user.isDemo) {
      setLoading(false);
      return;
    }

    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Load all data in parallel
        const [
          challengesData,
          friendsData,
          dashboardData,
          badgesData,
        ] = await Promise.all([
          challengesAPI.getAll().catch(() => []),
          friendsAPI.getAll().catch(() => []),
          analyticsAPI.getDashboard().catch(() => null),
          analyticsAPI.getBadges().catch(() => []),
        ]);

        setChallenges(challengesData || []);
        setFriends(friendsData || []);
        setDashboard(dashboardData);
        setBadges(badgesData || []);
        setLoading(false);
      } catch (err) {
        console.error('Error loading app data:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    loadData();
  }, [user]);

  // Refresh challenges
  const refreshChallenges = async () => {
    try {
      const data = await challengesAPI.getAll();
      setChallenges(data || []);
    } catch (err) {
      console.error('Error refreshing challenges:', err);
    }
  };

  // Refresh friends
  const refreshFriends = async () => {
    try {
      const data = await friendsAPI.getAll();
      setFriends(data || []);
    } catch (err) {
      console.error('Error refreshing friends:', err);
    }
  };

  // Refresh dashboard
  const refreshDashboard = async () => {
    try {
      const data = await analyticsAPI.getDashboard();
      setDashboard(data);
    } catch (err) {
      console.error('Error refreshing dashboard:', err);
    }
  };

  return {
    challenges,
    setChallenges,
    friends,
    setFriends,
    messages,
    setMessages,
    dashboard,
    badges,
    loading,
    error,
    refreshChallenges,
    refreshFriends,
    refreshDashboard,
  };
};
