// src/pages/VideoCall.js
import { useEffect, useRef } from "react";
import { useParams, useLocation } from "react-router-dom";
import "./VideoCall.css";

function VideoCall() {
  const { appointmentId } = useParams();
  const location = useLocation();
  const containerRef = useRef(null);

  // doctor name from URL (optional)
  const searchParams = new URLSearchParams(location.search);
  const doctorName = searchParams.get("doctor") || "Your Doctor";

  useEffect(() => {
    const domain = "meet.jit.si";
    const roomName = `MediConnect_OnlineConsultation_${appointmentId}`;

    if (window.JitsiMeetExternalAPI) {
      const api = new window.JitsiMeetExternalAPI(domain, {
        roomName: roomName,
        width: "100%",
        height: 500,
        parentNode: containerRef.current,
        userInfo: {
          displayName: "Patient",
        },
      });

      return () => api.dispose();
    }
  }, [appointmentId]);

  return (
    <div className="video-page">
      <h2>Online Video Consultation</h2>
      <p className="video-sub">
        Connecting with <strong>{doctorName}</strong> for Appointment #{appointmentId}
      </p>

      <div className="video-container" ref={containerRef}></div>

      <p className="video-note">
        Allow microphone & camera access when prompted.
      </p>
    </div>
  );
}

export default VideoCall;
