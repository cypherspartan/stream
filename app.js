
(() => {
  const cfg = window.STREAM_CONFIG;
  const $ = id => document.getElementById(id);

  function selectPlatform(platform) {
    document.querySelectorAll(".platform-card").forEach(btn =>
      btn.classList.toggle("active", btn.dataset.platform === platform)
    );

    const frame = $("playerFrame");
    frame.innerHTML = "";

    if (platform === "twitch") {
      $("playerTitle").textContent = "Twitch Stream";
      $("platformTag").textContent = "TWITCH";
      $("playerHint").textContent = "Twitch player · Sign in to chat and follow";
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
    } else {
      $("playerTitle").textContent = "YouTube Live";
      $("platformTag").textContent = "YOUTUBE";
      $("playerHint").textContent = "YouTube · Watch on the official channel";
      $("openChannel").href = cfg.youtubeChannelUrl + "/live";

      const placeholder = document.createElement("div");
      placeholder.className = "player-placeholder";

      placeholder.innerHTML =
        '<div class="pulse-ring"><span>▶</span></div>' +
        '<strong>YOUTUBE LIVE</strong>' +
        '<small>Visit the channel to watch the latest broadcast.</small>';

      const link = document.createElement("a");
      link.className = "button button-youtube";
      link.href = cfg.youtubeChannelUrl + "/live";
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "OPEN YOUTUBE LIVE ↗";

      placeholder.appendChild(link);
      frame.appendChild(placeholder);
    }
  }

  document.querySelectorAll(".platform-card").forEach(btn =>
    btn.addEventListener("click", () =>
      selectPlatform(btn.dataset.platform)
    )
  );

  $("year").textContent = new Date().getFullYear();

  selectPlatform("twitch");
})();
