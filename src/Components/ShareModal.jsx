import React, { useState } from "react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FiCopy } from "react-icons/fi";

import styles from "../Styles/ShareModal.module.css";

const ShareModal = ({ isOpen, onClose, shareUrl }) => {
  const [copiedPlatform, setCopiedPlatform] = useState(null);

  if (!isOpen) return null;

  const currentUrl = shareUrl || window.location.href;
  const encodedUrl = encodeURIComponent(currentUrl);

  const handleShare = (platform) => {
    let url = "";

    switch (platform) {
      case "facebook":
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
        break;
      case "whatsapp":
        url = `https://api.whatsapp.com/send?text=${encodedUrl}`;
        break;
      case "instagram":
        // No direct Instagram share URL
        alert("Instagram doesn’t support direct link sharing. Copy the link instead!");
        return;
      default:
        return;
    }

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async (platform) => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopiedPlatform(platform);
      setTimeout(() => setCopiedPlatform(null), 1500);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className={styles.overlay}>
      <div
        className={styles.modal}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
      >
        <h2 className={styles.title}>Share this page</h2>

        <div className={styles.icons}>
          {/* Facebook */}
          <div className={styles.shareRow}>
            <button
              onClick={() => handleShare("facebook")}
              className={`${styles.btn} ${styles.facebook}`}
            >
              <FaFacebookF /> Facebook
            </button>
            <button
              className={styles.copyBtn}
              onClick={() => handleCopy("facebook")}
              title="Copy link"
            >
              {copiedPlatform === "facebook" ? "✓" : <FiCopy />}
            </button>
          </div>

          {/* Instagram */}
          <div className={styles.shareRow}>
            <button
              onClick={() => handleShare("instagram")}
              className={`${styles.btn} ${styles.instagram}`}
            >
              <FaInstagram /> Instagram
            </button>
            <button
              className={styles.copyBtn}
              onClick={() => handleCopy("instagram")}
              title="Copy link"
            >
              {copiedPlatform === "instagram" ? "✓" : <FiCopy />}
            </button>
          </div>

          {/* WhatsApp */}
          <div className={styles.shareRow}>
            <button
              onClick={() => handleShare("whatsapp")}
              className={`${styles.btn} ${styles.whatsapp}`}
            >
              <FaWhatsapp /> WhatsApp
            </button>
            <button
              className={styles.copyBtn}
              onClick={() => handleCopy("whatsapp")}
              title="Copy link"
            >
              {copiedPlatform === "whatsapp" ? "✓" : <FiCopy />}
            </button>
          </div>
        </div>

        <button className={styles.closeBtn} onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default ShareModal;
