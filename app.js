(() => {
  const cfg = window.STREAM_CONFIG;
  const $ = id => document.getElementById(id);

  let selected = "twitch";
  let youtubeData = null;

  const youtubeLiveUrl = cfg.youtubeChannelUrl + "/live";

  function showPlaceholder(title, message, buttonText = "OPEN YOUTUBE LIVE ↗") {
    const frame = $("playerFrame");
    frame.innerHTML = "";

    const placeholder = document.createElement("div");
    placeholder.className = "player-placeholder";

    const ring = document.createElement("div");
    ring.className = "pulse-ring";
    ring.innerHTML = "<span>▶</span>";

    const heading = document.createElement("strong");
    heading.textContent = title;

    const description = document.createElement("small");
    description.textContent = message;

    const link = document.createElement("a");
    link.className = "button button-youtube";
    link.href = youtubeLiveUrl;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = buttonText;

    placeholder.append(ring, heading, description, link);
    frame.appendChild(placeholder);
  }

  function selectPlatform(platform) {
    selected = platform;

    document.querySelectorAll(".platform-card").forEach(btn =>
      btn.classList.toggle("active", btn.dataset.platform === platform)
    );

    const frame = $("playerFrame");
    frame.innerHTML = "";

    if (platform === "twitch") {
      $("playerTitle").textContent = "Twitch Stream";
      $("platformTag").textContent = "TWITCH";
      $("playerHint").textContent = "Twitch player · Sign in to chat and follow";
      $("openChannel").textContent = "OPEN TWITCH CHANNEL ↗";
      $("openChannel").href =
        "https://www.twitch.tv/" + cfg.twitchChannel;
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
      return;
    }

    $("playerTitle").textContent = "YouTube Live";
    $("platformTag").textContent = "YOUTUBE";
    $("playerHint").textContent = "YouTube · Current live broadcast";
    $("openChannel").href = youtubeLiveUrl;
    $("openChannel").textContent = "OPEN YOUTUBE LIVE ↗";

    if (youtubeData?.live && youtubeData.videoId) {
      const iframe = document.createElement("iframe");

      iframe.src =
        "https://www.youtube-nocookie.com/embed/" +
        encodeURIComponent(youtubeData.videoId);

      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.title = youtubeData.title || "CypherSpartan YouTube Live";

      frame.appendChild(iframe);
    } else {
      showPlaceholder(
        "YOUTUBE CURRENTLY OFFLINE",
        "No live broadcast yet, Please stay tunned."
      );
    }
  }

  async function refreshYouTube() {
    try {
      const response = await fetch(
        "youtube-live.json?t=" + Date.now(),
        { cache: "no-store" }
      );

      if (!response.ok) {
        throw new Error("YouTube live data unavailable");
      }

      youtubeData = await response.json();

      if (selected === "youtube") {
        selectPlatform("youtube");
      }

      console.log(
        "YouTube broadcast:",
        youtubeData.live ? youtubeData.videoId : "Offline"
      );
    } catch (error) {
      console.error("YouTube update failed:", error);
    }
  }

  document.querySelectorAll(".platform-card").forEach(btn =>
    btn.addEventListener("click", () =>
      selectPlatform(btn.dataset.platform)
    )
  );

  $("year").textContent = new Date().getFullYear();

  selectPlatform("twitch");
  refreshYouTube();

  // Refresh YouTube information every five minutes.
  setInterval(refreshYouTube, 5 * 60 * 1000);
})();
