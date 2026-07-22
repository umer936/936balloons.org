const scrollButton = document.getElementById("scrollToTimeline");

if (scrollButton) {
  scrollButton.addEventListener("click", () => {
    const timeline = document.getElementById("timeline");
    if (!timeline) return;

    timeline.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}
