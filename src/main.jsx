import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// a page opened before a new version was published: reload once to get the new files
window.addEventListener("vite:preloadError",e=>{ try{ if(sessionStorage.getItem("preReload")==="1")return; sessionStorage.setItem("preReload","1"); }catch{} e.preventDefault(); location.reload(); });
window.addEventListener("load",()=>setTimeout(()=>{ try{ sessionStorage.removeItem("preReload"); }catch{} },10000));
