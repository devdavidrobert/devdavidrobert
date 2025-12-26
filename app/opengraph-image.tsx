import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "David Robert - Data Analyst & Full-Stack Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Background Pattern */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage:
              "radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.15) 0%, transparent 40%)",
            display: "flex",
          }}
        />

        {/* Content Container */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "60px",
            textAlign: "center",
          }}
        >
          {/* Profile Avatar Circle */}
          <div
            style={{
              width: "140px",
              height: "140px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #0891b2 0%, #06b6d4 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "30px",
              boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
              border: "4px solid rgba(255,255,255,0.3)",
            }}
          >
            <span
              style={{
                fontSize: "56px",
                color: "white",
                fontWeight: "bold",
              }}
            >
              DR
            </span>
          </div>

          {/* Name */}
          <h1
            style={{
              fontSize: "72px",
              fontWeight: "bold",
              color: "white",
              margin: "0 0 16px 0",
              textShadow: "0 4px 20px rgba(0,0,0,0.3)",
              letterSpacing: "-2px",
            }}
          >
            David Robert
          </h1>

          {/* Title */}
          <p
            style={{
              fontSize: "32px",
              color: "rgba(255,255,255,0.95)",
              margin: "0 0 24px 0",
              fontWeight: "500",
            }}
          >
            Data Analyst & Full-Stack Developer
          </p>

          {/* Skills Tags */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {["React", "Next.js", "TypeScript", "Python", "Data Analytics"].map(
              (skill) => (
                <span
                  key={skill}
                  style={{
                    background: "rgba(255,255,255,0.2)",
                    color: "white",
                    padding: "8px 20px",
                    borderRadius: "20px",
                    fontSize: "18px",
                    fontWeight: "500",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.3)",
                  }}
                >
                  {skill}
                </span>
              )
            )}
          </div>

          {/* Website URL */}
          <p
            style={{
              fontSize: "20px",
              color: "rgba(255,255,255,0.8)",
              marginTop: "40px",
              fontWeight: "400",
            }}
          >
            www.devdavidrobert.com
          </p>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

