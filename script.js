(() => {
  "use strict";

  const links = window.DRIVE_LINKS || {
    videos: {}, folders: {}, pdfs: {}, sites: {}, evidence: {}
  };

  function getDriveFileId(value) {
    if (!value) return "";
    const match =
      value.match(/\/d\/([a-zA-Z0-9_-]+)/) ||
      value.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    return match ? match[1] : "";
  }

  function getDriveViewUrl(value) {
    const id = getDriveFileId(value);
    return id
      ? `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`
      : value;
  }

  function getDrivePreviewUrl(value) {
    const id = getDriveFileId(value);
    return id
      ? `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview`
      : "";
  }

  // Shared, contained video popup used by Home and Projects pages.
  const modal = document.querySelector(".video-modal");
  const modalIframe = modal?.querySelector(".video-frame iframe");
  const modalTitle = modal?.querySelector(".modal-title");
  const driveOpen = modal?.querySelector(".drive-open");

  const projectTitles = {
    sitescout: "SiteScout",
    b2b: "B2B Account Intelligence",
    eyecapsule: "EyeCapsule Learning Platform"
  };

  function openProjectVideo(key) {
    if (!modal || !modalIframe || !modalTitle) return;

    const videoUrl = (links.videos || {})[key] || "";
    const previewUrl = getDrivePreviewUrl(videoUrl);

    modalTitle.textContent = projectTitles[key] || "Project walkthrough";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("video-modal-open");

    if (previewUrl) {
      modalIframe.src = previewUrl;
      modal.querySelector(".video-frame")?.classList.add("has-video");
      if (driveOpen) {
        driveOpen.href = getDriveViewUrl(videoUrl);
        driveOpen.hidden = false;
      }
    } else {
      modalIframe.removeAttribute("src");
      modal.querySelector(".video-frame")?.classList.remove("has-video");
      const placeholder = modal.querySelector(".video-placeholder p");
      if (placeholder) {
        placeholder.textContent =
          "Add the Google Drive video share URL in drive-links.js to enable playback.";
      }
      if (driveOpen) {
        driveOpen.removeAttribute("href");
        driveOpen.hidden = true;
      }
    }
  }

  function closeProjectVideo() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (modalIframe) modalIframe.removeAttribute("src");
    modal.querySelector(".video-frame")?.classList.remove("has-video");
    document.body.classList.remove("video-modal-open");
  }

  if (modal) {
    modal.querySelector(".modal-close")?.addEventListener("click", closeProjectVideo);
    modal.querySelector(".modal-backdrop")?.addEventListener("click", closeProjectVideo);

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("open")) {
        closeProjectVideo();
      }
    });
  }

  // Homepage featured project buttons.
  document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => {
      openProjectVideo(button.dataset.project);
    });
  });

  // Projects page Watch Demo buttons open the same small popup.
  document.querySelectorAll("[data-inline-play]").forEach((button) => {
    button.addEventListener("click", () => {
      openProjectVideo(button.dataset.inlinePlay);
    });
  });

  function configureResourceLinks(selector, source, keyAttribute, label) {
    document.querySelectorAll(selector).forEach((anchor) => {
      const key = anchor.dataset[keyAttribute];
      const url = ((links[source] || {})[key] || "").trim();

      if (url) {
        anchor.href = url;
        anchor.target = "_blank";
        anchor.rel = "noreferrer";
        anchor.removeAttribute("aria-disabled");
        anchor.classList.remove("is-pending-resource");
      } else {
        anchor.href = "#";
        anchor.setAttribute("aria-disabled", "true");
        anchor.classList.add("is-pending-resource");
        anchor.addEventListener("click", (event) => {
          event.preventDefault();
          alert(`Add the ${label} URL for this project in drive-links.js.`);
        });
      }
    });
  }

  // PDF and folder actions always open their destination in a new tab.
  configureResourceLinks("[data-project-pdf]", "pdfs", "projectPdf", "documentation PDF");
  configureResourceLinks("[data-drive-folder]", "folders", "driveFolder", "Google Drive folder");
  configureResourceLinks("[data-project-site]", "sites", "projectSite", "staging website");

  // Evidence links used by Experience and Credentials pages.
  document.querySelectorAll("[data-evidence]").forEach((anchor) => {
    const url = (links.evidence || {})[anchor.dataset.evidence] || "";
    if (url.trim()) {
      anchor.href = url.trim();
      anchor.target = "_blank";
      anchor.rel = "noreferrer";
      anchor.classList.add("is-configured");
      anchor.classList.remove("is-pending");
    } else {
      anchor.href = "#";
      anchor.classList.add("is-pending");
      anchor.addEventListener("click", (event) => {
        event.preventDefault();
        alert("Add this document URL in drive-links.js.");
      });
    }
  });

  // Mobile navigation.
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => navLinks.classList.toggle("show"));
  }

  // Project category filters.
  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((item) => {
        item.classList.remove("active");
      });
      button.classList.add("active");

      const filter = button.dataset.filter;
      document.querySelectorAll(".detail-project").forEach((card) => {
        card.hidden = !(filter === "all" || card.dataset.category === filter);
      });
    });
  });
})();
