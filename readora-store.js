/**
 * Readora Shared Store Helpers (cached across all pages)
 * Centralizes HTML escaping, shareable book.html links, and price formatting.
 */
(function () {
  'use strict';
  const ReadoraStore = {
    escapeHTML(str) {
      if (window.SecurityUtils && typeof SecurityUtils.escapeHTML === 'function') {
        return SecurityUtils.escapeHTML(String(str ?? ''));
      }
      return String(str ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[c]));
    },
    getBookPageUrl(bookId) {
      return 'book.html?id=' + encodeURIComponent(String(bookId || ''));
    },
    formatINR(amount) {
      const n = Number(amount) || 0;
      return '₹' + n.toFixed(n % 1 === 0 ? 0 : 2);
    },
    getFreeDeliveryThreshold() {
      return (window.ReadoraConfig && ReadoraConfig.app && ReadoraConfig.app.freeDeliveryThreshold) || 599;
    }
  };
  window.ReadoraStore = ReadoraStore;
})();
