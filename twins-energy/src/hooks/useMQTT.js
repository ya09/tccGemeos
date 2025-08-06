import { useEffect, useState } from "react";
import mqtt from "mqtt";
import { checkAnomaly } from "../utils/anomalyDetection";

export default function useMQTT(topics) {
  const [data, setData] = useState({});

  useEffect(() => {
    const client = mqtt.connect("wss://broker.hivemq.com:8884/mqtt");

    client.on("connect", () => {
      topics.forEach((topic) => client.subscribe(topic));
    });

    const state = {};
    const history = {};

    client.on("message", (topic, message) => {
      const json = JSON.parse(message.toString());
      const machine = topic.split("/")[0];
      const value = json?.energy || 0;

      if (!history[machine]) history[machine] = [];

      history[machine].push(value);
      if (history[machine].length > 30) history[machine].shift();

      const isAnomaly = checkAnomaly(history[machine]);

      state[machine] = {
        energy: value,
        status: json.status,
        isAnomaly,
      };

      setData({ ...state });
    });

    return () => client.end();
  }, [topics]);

  return data;
}
