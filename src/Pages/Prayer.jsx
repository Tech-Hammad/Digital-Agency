import { useState, useEffect } from 'react';
import axios from 'axios';
import "../Pages/styles/Prayer.css";

export const Prayer = () => {
  const [prayerTimings, setprayerTimings] = useState([]);
  const [latitude, setLatitude] = useState("31.5204");
  const [longitude, setLongitude] = useState("74.3587");
  const [month, setMonth] = useState("1");
  const [year, setYear] = useState("2026");

  const [todayPrayer, setTodayPrayer] = useState(null);
  const [currentPrayer, setCurrentPrayer] = useState("");
  const [nextPrayer, setNextPrayer] = useState("");
  const [countdown, setCountdown] = useState("");

  const fetchFact = async () => {
    const url = `https://api.aladhan.com/v1/calendar/${year}/${month}?latitude=${latitude}&longitude=${longitude}&method=2`;

    const res = await axios.get(url);
    const prayers = [];
    const result = res.data.data;

    result.map((element) => {
      const p = {
        date: element.date.readable,
        weekday: element.date.gregorian.weekday.en,
        hijri: element.date.hijri.date,
        Fajr: element.timings.Fajr,
        Dhuhr: element.timings.Dhuhr,
        Asr: element.timings.Asr,
        Maghrib: element.timings.Maghrib,
        Isha: element.timings.Isha,
      }
      prayers.push(p);
    });

    setprayerTimings(prayers);
    const todayIndex = new Date().getDate() - 1;
    setTodayPrayer(result[todayIndex]);
  };

  const parseTime = (t) => {
    const time = t.split(" ")[0];
    const [h, m] = time.split(":");
    const d = new Date();
    d.setHours(h, m, 0, 0);
    return d;
  };

  const updatePrayerStatus = () => {
    if (!todayPrayer) return;

    const now = new Date();
    const t = todayPrayer.timings;

    const times = {
      Fajr: parseTime(t.Fajr),
      Dhuhr: parseTime(t.Dhuhr),
      Asr: parseTime(t.Asr),
      Maghrib: parseTime(t.Maghrib),
      Isha: parseTime(t.Isha),
    };

    const order = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

    for (let i = 0; i < order.length; i++) {
      if (now < times[order[i]]) 
      {
        setCurrentPrayer(i === 0 ? "Isha" : order[i - 1]);
        setNextPrayer(order[i]);
        setCountdown(formatTime(times[order[i]] - now));
        return;
      }
    }

    setCurrentPrayer("Isha");
    setNextPrayer("Fajr (Tomorrow)");
    setCountdown(formatTime(times.Fajr.getTime() + 86400000 - now));
  };

  const formatTime = (ms) => {
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    return `${h}h ${m}m ${s}s`;
  };

  useEffect(() => {
    const interval = setInterval(updatePrayerStatus, 1000);
    return () => clearInterval(interval);
  }, [todayPrayer]);

  return (
    <div className="container">

      {todayPrayer && (
        <div className="statusBox">
          <h2>Today's Prayer Times</h2>
          <p><b>Current Prayer:</b> {currentPrayer}</p>
          <p><b>Next Prayer:</b> {nextPrayer}</p>
          <p><b>Time Remaining:</b> {countdown}</p>

          <div className="todayPrayers">
            {["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"].map((p) => (
              <div
                key={p}
                className={`prayerItem ${currentPrayer === p ? "activePrayer" : ""} ${nextPrayer === p ? "nextPrayer" : ""}`}>
                <span className="prayerName">{p}</span>
                <span className="prayerTime">{todayPrayer.timings[p]}</span>
              </div>
            ))}
          </div>

        </div>
      )}

      <h1>Prayer Time Finder Monthwise</h1>

      <div style={{ marginBottom: "20px" }}>
        <input value={latitude} onChange={(e) => setLatitude(e.target.value)} placeholder="Latitude" />
        <input value={longitude} onChange={(e) => setLongitude(e.target.value)} placeholder="Longitude" />
        <select value={month} onChange={(e) => setMonth(e.target.value)}>
          <option value="1">January</option>
          <option value="2">February</option>
          <option value="3">March</option>
          <option value="4">April</option>
          <option value="5">May</option>
          <option value="6">June</option>
          <option value="7">July</option>
          <option value="8">August</option>
          <option value="9">September</option>
          <option value="10">October</option>
          <option value="11">November</option>
          <option value="12">December</option>
        </select>

        <input type='number' value={year} onChange={(e) => setYear(e.target.value)} placeholder="Year" />
        <button onClick={fetchFact} className="button">Find Prayers</button>
      </div>

      <h1>Complete Prayer Timing of {month}, {year}</h1>
      <table className="table">
        <thead>
          <tr>
            <th className="th">Date</th>
            <th className="th">Weekday</th>
            <th className="th">Hijri</th>
            <th className="th">Fajr</th>
            <th className="th">Dhuhr</th>
            <th className="th">Asr</th>
            <th className="th">Maghrib</th>
            <th className="th">Isha</th>
          </tr>
        </thead>
        <tbody>
          {prayerTimings.map((element, index) => (
            <tr key={index}>
              <td className="td">{element.date}</td>
              <td className="td">{element.weekday}</td>
              <td className="td">{element.hijri}</td>
              <td className="td">{element.Fajr}</td>
              <td className="td">{element.Dhuhr}</td>
              <td className="td">{element.Asr}</td>
              <td className="td">{element.Maghrib}</td>
              <td className="td">{element.Isha}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
