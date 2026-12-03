export function getWeatherInfo(code) {
  if (code === 0) {
    return {
      emoji: "☀️",
      description: "Clear sky",
    };
  }

  if (code >= 1 && code <= 3) {
    return {
      emoji: "⛅",
      description: "Partly cloudy",
    };
  }

  if (code === 45 || code === 48) {
    return {
      emoji: "🌫️",
      description: "Fog",
    };
  }

  if (code >= 51 && code <= 67) {
    return {
      emoji: "🌧️",
      description: "Rain",
    };
  }

  if (code >= 71 && code <= 77) {
    return {
      emoji: "❄️",
      description: "Snow",
    };
  }

  if (code >= 80 && code <= 82) {
    return {
      emoji: "🌦️",
      description: "Rain showers",
    };
  }

  if (code >= 95 && code <= 99) {
    return {
      emoji: "⛈️",
      description: "Thunderstorm",
    };
  }

  return {
    emoji: "🌤️",
    description: "Unknown weather",
  };
}