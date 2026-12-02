(() => {
  const cfg = window.STREAM_CONFIG;
  const $ = id => document.getElementById(id);
  let selected = "twitch";
  let feed = null;

  const setStatus = (platform, live) => {
    const status = $(platform + "Status"), dot = $(platform + "Dot");
    status.textContent = live ? "LIVE" : "OFFLINE";
    status.parentElement.classList.toggle("live", !!live);
    status.parentElement.classList.toggle("offline", !live);
  };

  const setHeader = () => {
    const anyLive = !!(feed && (feed.twitch?.live || feed.youtube?.live));
    $("headerStatus").textContent = anyLive ? "LIVE NOW" : "CURRENTLY OFFLINE";
    $("headerDot").parentElement.classList.toggle("live", anyLive);
    $("headerDot").parentElement.classList.toggle("offline", !anyLive);
  };

  function selectPlatform(platform) {
    selected = platform;
    document.querySelectorAll(".platform-card").forEach(btn =>
      btn.classList.toggle("active", btn.dataset.platform === platform));
    const frame = $("playerFrame");
    frame.innerHTML = "";
    const placeholder = document.createElement("div");
    placeholder.className = "player-placeholder";
    const link = document.createElement("a");
    link.className = "button " + (platform === "twitch" ? "button-twitch" : "button-youtube");
    link.target = "_blank"; link.rel = "noopener";
    if (platform === "twitch") {
      $("playerTitle").textContent = "Twitch Stream";
      $("platformTag").textContent = "TWITCH";
      $("playerHint").textContent = "Twitch player · Sign in to chat and follow";
      $("openChannel").href = "https://www.twitch.tv/" + cfg.twitchChannel;
      const iframe = document.createElement("iframe");
      const url = new URL("https://player.twitch.tv/");
      url.searchParams.set("channel", cfg.twitchChannel);
      url.searchParams.set("parent", location.hostname);
      url.searchParams.set("autoplay", "false");
      url.searchParams.set("muted", "true");
      iframe.src = url.toString();
      iframe.allow = "autoplay; fullscreen";
      iframe.allowFullscreen = true;
      iframe.title = "CypherSpartan Twitch live stream";
      frame.appendChild(iframe);
    } else {
      $("playerTitle").textContent = "YouTube Live";
      $("platformTag").textContent = "YOUTUBE";
      $("playerHint").textContent = "YouTube · Open the channel if no live broadcast is available";
      $("openChannel").href = cfg.youtubeChannelUrl + "/live";
      if (feed?.youtube?.videoId) {
        const iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(feed.youtube.videoId) + "?autoplay=0";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        iframe.title = "CypherSpartan YouTube live stream";
        frame.appendChild(iframe);
      } else {
        placeholder.innerHTML = '<div class="pulse-ring"><span>▶</span></div><strong>YOUTUBE LIVE</strong><small>Open the channel to watch the current broadcast.</small>';
        link.href = cfg.youtubeChannelUrl + "/live";
        link.textContent = "OPEN YOUTUBE LIVE ↗";
        placeholder.appendChild(link);
        frame.appendChild(placeholder);
      }
    }
  }

  async function refreshStatus() {
    try {
      const response = await fetch(cfg.statusFeed + "?t=" + Date.now(), {cache:"no-store"});
      if (!response.ok) throw new Error("Status feed unavailable");
      feed = await response.json();
      setStatus("twitch", !!feed.twitch?.live);
      setStatus("youtube", !!feed.youtube?.live);
      setHeader();
      $("updatedAt").textContent = feed.updatedAt ? new Date(feed.updatedAt).toLocaleTimeString([], {hour:"numeric",minute:"2-digit"}) : "STATUS FEED LOADED";
      if (selected === "youtube" && feed.youtube?.videoId) selectPlatform("youtube");
    } catch (e) {
      $("headerStatus").textContent = "STATUS UNAVAILABLE";
      $("updatedAt").textContent = "STATUS FEED NOT CONNECTED";
    }
  }

  document.querySelectorAll(".platform-card").forEach(btn =>
    btn.addEventListener("click", () => selectPlatform(btn.dataset.platform)));
  $("year").textContent = new Date().getFullYear();
  selectPlatform("twitch");
  refreshStatus();
  setInterval(refreshStatus, Math.max(15, cfg.refreshSeconds || 30) * 1000);
})();
