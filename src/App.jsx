import React from "react";
import useCounter from "./hooks/useCounter";
import useToggle from "./hooks/useToggle";
import useLocalStorage from "./hooks/localstorage";
import useFetch from "./hooks/fetch";
import useInput from "./hooks/input";
import useDebounce from "./hooks/bounce";
import usePrevious from "./hooks/previous";
import useHover from "./hooks/hover";
import useTitle from "./hooks/title";
import useTimeout from "./hooks/timeout";
import useClipboard from "./hooks/clipboard";
import useMediaQuery from "./hooks/mediaquery";
import useOnlineStatus from "./hooks/onlinestatus";
import useGeolocation from "./hooks/location";
import useTheme from "./hooks/theme";

function App() {
  // 1️⃣ Counter
  const { count, increment, decrement, reset } = useCounter(0);

  // 2️⃣ Toggle
  const [isOn, toggle] = useToggle(false);

  // 3️⃣ Local Storage
  const [storedTheme, setStoredTheme] = useLocalStorage("theme", "dark");

  // 4️⃣ Fetch
  const { data, loading, error: fetchError } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  // 5️⃣ Input
  const { value, onChange } = useInput("");

  // 6️⃣ Debounce
  const debouncedValue = useDebounce(value, 500);

  // 7️⃣ Previous
  const prevValue = usePrevious(value);

  // 8️⃣ Hover
  const [isHovered, hoverRef] = useHover();

  // 9️⃣ Title
  useTitle("My Page Title");

  // 🔟 Timeout
  useTimeout(() => {
    console.log("Hello!");
  }, 3000);

  // 11️⃣ Clipboard
  const { copy, copied } = useClipboard();

  // 12️⃣ Media Query
  const isMobile = useMediaQuery("(max-width: 768px)");

  // 13️⃣ Online Status
  const isOnline = useOnlineStatus();

  // 14️⃣ Geolocation
  const { latitude, longitude, error: geoError } = useGeolocation();

  // 15️⃣ Theme
  const { theme, toggleTheme } = useTheme();

  return (
    <div style={{ padding: "20px" }}>
      {/* Counter */}
      <h2>Counter: {count}</h2>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>

      <hr />

      {/* Toggle */}
      <h2>{isOn ? "ON" : "OFF"}</h2>
      <button onClick={toggle}>Toggle</button>

      <hr />

      {/* Local Storage */}
      <h2>Stored Theme: {storedTheme}</h2>
      <button onClick={() => setStoredTheme("light")}>Light</button>
      <button onClick={() => setStoredTheme("dark")}>Dark</button>

      <hr />

      {/* Input + Debounce + Previous */}
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Type here..."
      />
      <p>Current Value: {value}</p>
      <p>Debounced Value: {debouncedValue}</p>
      <p>Previous Value: {prevValue}</p>

      <hr />

      {/* Hover */}
      <div
        ref={hoverRef}
        style={{
          padding: "20px",
          border: "1px solid black",
          width: "200px",
          textAlign: "center",
          backgroundColor: isHovered ? "#d1ffd6" : "#f5f5f5",
        }}
      >
        {isHovered ? "Hovered 😃" : "Hover Me"}
      </div>

      <hr />

      {/* Fetch */}
      {loading && <p>Loading...</p>}
      {fetchError && <p>{fetchError}</p>}
      {data && (
        <ul>
          {data.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}

      <hr />

      {/* Clipboard */}
      <button onClick={() => copy("Hello from React Hooks!")}>
        Copy Text
      </button>
      {copied && <p>Copied to clipboard ✅</p>}

      <hr />

      {/* Media Query */}
      <p>Device Type: {isMobile ? "Mobile 📱" : "Desktop 💻"}</p>

      <hr />

      {/* Online Status */}
      <p>Status: {isOnline ? "Online " : "Offline "}</p>

      <hr />

      {/* Geolocation */}
      <h2>Geolocation</h2>
      {geoError && <p>Error: {geoError}</p>}
      {!geoError && (
        <>
          <p>Latitude: {latitude ?? "Loading..."}</p>
          <p>Longitude: {longitude ?? "Loading..."}</p>
        </>
      )}

      <hr />

      {/* Theme */}
      <h2>Theme</h2>
      <p>Current Theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
}

export default App;
