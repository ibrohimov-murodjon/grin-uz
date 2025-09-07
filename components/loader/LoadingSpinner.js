import { ClipLoader } from "react-spinners";

export default function LoadingSpinner({
  size = 50,
  color = "#ffffff",
  message = "Loading...",
}) {
  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          gap: "10px",
        }}
      >
        <ClipLoader
          color={color}
          loading={true}
          size={size}
          aria-label="Loading Spinner"
          data-testid="loader"
        />
      </div>
      {message && (
        <p
          style={{
            color: "#ffffff",
            fontSize: "16px",
            margin: 0,
            fontWeight: "500",
          }}
        >
          {message}
        </p>
      )}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          bottom: 0,
          width: "100%",
          backdropFilter: "blur(5px)",
          zIndex: -1,
        }}
      ></div>
    </>
  );
}
