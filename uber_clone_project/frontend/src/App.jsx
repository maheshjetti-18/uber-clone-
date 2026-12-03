import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { apiRequest } from "./api";

export default function App() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [rideType, setRideType] = useState("Economy");
  const [rides, setRides] = useState([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) loadRides();
    else setRides([]);
  }, [session]);

  async function authenticate(mode) {
    setBusy(true); setMessage("");
    try {
      const result = mode === "signup"
        ? await supabase.auth.signUp({ email, password })
        : await supabase.auth.signInWithPassword({ email, password });
      if (result.error) throw result.error;
      setMessage(mode === "signup" ? "Account created. Check your email if confirmation is enabled." : "Signed in.");
      if (result.data.session) setSession(result.data.session);
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }

  async function loadRides() {
    try {
      const result = await apiRequest("/api/rides", session);
      setRides(result.rides || []);
    } catch (error) { setMessage(error.message); }
  }

  async function requestRide(event) {
    event.preventDefault();
    setBusy(true); setMessage("");
    try {
      await apiRequest("/api/rides", session, {
        method: "POST",
        body: JSON.stringify({ pickup, dropoff, ride_type: rideType })
      });
      setPickup(""); setDropoff("");
      setMessage("Ride requested successfully.");
      await loadRides();
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }

  async function cancelRide(id) {
    try {
      await apiRequest(`/api/rides/${id}/cancel`, session, { method: "PATCH" });
      setMessage("Ride cancelled.");
      await loadRides();
    } catch (error) { setMessage(error.message); }
  }

  async function signOut() {
    await supabase.auth.signOut();
    setSession(null);
    setMessage("Signed out.");
  }

  return (
    <main className="page">
      <nav className="topbar">
        <div className="brand"><span className="brand-mark">R</span> RideNow</div>
        {session && <button className="ghost" onClick={signOut}>Sign out</button>}
      </nav>

      <section className="hero">
        <div>
          <p className="eyebrow">YOUR RIDE, YOUR WAY</p>
          <h1>Move around<br /><span>with ease.</span></h1>
          <p className="sub">A simple ride-booking demo built with React, Express and Supabase.</p>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="road"></div><div className="car">🚘</div><div className="pin">●</div></div>
      </section>

      {message && <div className="notice" role="status">{message}</div>}

      {!session ? (
        <section className="panel auth-panel">
          <h2>Welcome</h2>
          <p className="muted">Sign in or create an account to book a ride.</p>
          <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></label>
          <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 6 characters" /></label>
          <div className="actions">
            <button disabled={busy || !email || password.length < 6} onClick={() => authenticate("signin")}>Sign in</button>
            <button className="secondary" disabled={busy || !email || password.length < 6} onClick={() => authenticate("signup")}>Create account</button>
          </div>
        </section>
      ) : (
        <div className="content-grid">
          <section className="panel">
            <div className="panel-heading"><div><p className="eyebrow">BOOK A RIDE</p><h2>Where to?</h2></div><span className="mini-icon">↗</span></div>
            <form onSubmit={requestRide}>
              <label>Pickup location<input value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Enter pickup location" required /></label>
              <label>Drop-off location<input value={dropoff} onChange={e => setDropoff(e.target.value)} placeholder="Where are you going?" required /></label>
              <label>Choose your ride
                <select value={rideType} onChange={e => setRideType(e.target.value)}>
                  <option>Economy</option><option>Comfort</option><option>XL</option>
                </select>
              </label>
              <button className="wide" disabled={busy}>Request ride</button>
            </form>
            <p className="small muted">Demo only: no driver is dispatched and no payment is collected.</p>
          </section>

          <section className="panel history">
            <div className="panel-heading"><div><p className="eyebrow">YOUR ACTIVITY</p><h2>Ride history</h2></div><button className="refresh" onClick={loadRides}>↻</button></div>
            {rides.length === 0 ? <div className="empty"><div>🧭</div><strong>No rides yet</strong><p>Your requested rides will show here.</p></div> :
              <div className="ride-list">{rides.map(ride => (
                <article className="ride" key={ride.id}>
                  <div className="route-dot"><span></span><span></span></div>
                  <div className="ride-info"><strong>{ride.pickup}</strong><span className="muted">to {ride.dropoff}</span><div className="ride-meta">{ride.ride_type} · {ride.status}</div></div>
                  {ride.status === "requested" && <button className="cancel" onClick={() => cancelRide(ride.id)}>Cancel</button>}
                </article>
              ))}</div>}
          </section>
        </div>
      )}
      <footer>RideNow demo project · React + Express + Supabase</footer>
    </main>
  );
}
