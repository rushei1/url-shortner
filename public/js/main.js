document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('shorten-form');
  const result = document.getElementById('result');
  const shortUrlInput = document.getElementById('short-url');
  const copyBtn = document.getElementById('copy-btn');
  const analyticsLink = document.getElementById('analytics-link');
  const urlError = document.getElementById('url-error');
  const slugError = document.getElementById('slug-error');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      urlError.textContent = '';
      slugError.textContent = '';

      const url = document.getElementById('url').value.trim();
      const customSlug = document.getElementById('customSlug').value.trim();

      try {
        const res = await fetch('/api/shorten', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url, customSlug: customSlug || undefined }),
        });

        const data = await res.json();

        if (data.success) {
          shortUrlInput.value = data.shortUrl;
          analyticsLink.href = `/analytics/${data.slug}`;
          result.classList.remove('hidden');
        } else {
          (data.errors || []).forEach((err) => {
            if (err.field === 'url') urlError.textContent = err.message;
            if (err.field === 'customSlug') slugError.textContent = err.message;
          });
        }
      } catch {
        urlError.textContent = 'Something went wrong. Please try again.';
      }
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(shortUrlInput.value);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => (copyBtn.textContent = 'Copy'), 2000);
      } catch {
        shortUrlInput.select();
        document.execCommand('copy');
        copyBtn.textContent = 'Copied!';
        setTimeout(() => (copyBtn.textContent = 'Copy'), 2000);
      }
    });
  }
});
