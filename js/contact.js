(() => {
  // 공개 문의 폼의 Formspree endpoint입니다. 비밀번호나 인증 토큰은 포함하지 않습니다.
  const formspreeEndpoint = "https://formspree.io/f/mzegvwjv";
  const contactForm = document.querySelector("#contact-form");
  const submitButton = document.querySelector("#contact-submit");
  const formFeedback = document.querySelector("#form-feedback");

  if (!contactForm || !submitButton || !formFeedback) return;

  const contactFields = [
    {
      input: document.querySelector("#contact-name"),
      error: document.querySelector("#name-error"),
      label: "이름"
    },
    {
      input: document.querySelector("#contact-email"),
      error: document.querySelector("#email-error"),
      label: "이메일"
    },
    {
      input: document.querySelector("#contact-message"),
      error: document.querySelector("#message-error"),
      label: "메시지"
    }
  ];

  let hasAttemptedSubmit = false;
  let isSubmitting = false;

  const getFieldError = ({ input, label }) => {
    const value = input.value.trim();

    if (!value) return `${label}을(를) 입력해 주세요.`;

    if (input.type === "email") {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;
      if (!emailPattern.test(value)) return "올바른 이메일 주소를 입력해 주세요.";
    }

    return "";
  };

  const renderFieldError = ({ input, error }, message) => {
    error.textContent = message;
    input.setAttribute("aria-invalid", String(Boolean(message)));
    input.classList.toggle("is-invalid", Boolean(message));
  };

  const renderFormMessage = (state, message) => {
    formFeedback.textContent = message;
    formFeedback.classList.remove("is-error", "is-success", "is-info", "is-sending");
    if (state) formFeedback.classList.add(`is-${state}`);
  };

  const getConfiguredEndpoint = () => {
    if (!formspreeEndpoint) return "";

    try {
      const endpoint = new URL(formspreeEndpoint);
      const isFormspreeEndpoint = endpoint.protocol === "https:" &&
        endpoint.hostname === "formspree.io" &&
        /^\/f\/[a-zA-Z0-9]+\/?$/u.test(endpoint.pathname);

      return isFormspreeEndpoint ? endpoint.href : null;
    } catch (error) {
      return null;
    }
  };

  const sendToFormspree = async (endpoint) => {
    const formData = new FormData(contactForm);
    contactFields.forEach(({ input }) => {
      formData.set(input.name, input.value.trim());
    });

    const response = await fetch(endpoint, {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" }
    });

    let responseData = {};
    try {
      responseData = await response.json();
    } catch (error) {
      responseData = {};
    }

    if (!response.ok) {
      if (response.status === 429) {
        throw new Error("요청이 많아 전송하지 못했습니다. 잠시 후 다시 시도해 주세요.");
      }

      const serverMessage = Array.isArray(responseData.errors)
        ? responseData.errors.map(({ message }) => message).filter(Boolean).join(" ")
        : "";
      throw new Error(serverMessage || "메시지를 전송하지 못했습니다. 입력 내용을 확인해 주세요.");
    }
  };

  contactFields.forEach((field) => {
    field.input.addEventListener("input", () => {
      if (hasAttemptedSubmit || field.input.getAttribute("aria-invalid") === "true") {
        renderFieldError(field, getFieldError(field));
      }
    });
  });

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    hasAttemptedSubmit = true;
    const validationResults = contactFields.map((field) => ({
      field,
      message: getFieldError(field)
    }));

    validationResults.forEach(({ field, message }) => renderFieldError(field, message));

    const firstInvalidField = validationResults.find(({ message }) => message);
    if (firstInvalidField) {
      renderFormMessage("error", "입력 내용을 확인해 주세요. 표시된 항목을 수정한 뒤 다시 제출해 주세요.");
      firstInvalidField.field.input.focus();
      return;
    }

    const endpoint = getConfiguredEndpoint();
    if (endpoint === "") {
      renderFormMessage("info", "입력 검증이 완료되었습니다. Formspree 엔드포인트가 설정되지 않아 이메일은 전송하지 않았습니다.");
      return;
    }

    if (!endpoint) {
      renderFormMessage("error", "Formspree 엔드포인트 설정을 확인해 주세요.");
      return;
    }

    isSubmitting = true;
    submitButton.disabled = true;
    submitButton.textContent = "전송 중…";
    renderFormMessage("sending", "문의 내용을 전송하고 있습니다.");

    try {
      await sendToFormspree(endpoint);
      contactForm.reset();
      contactFields.forEach((field) => renderFieldError(field, ""));
      hasAttemptedSubmit = false;
      renderFormMessage("success", "문의가 성공적으로 전송되었습니다.");
    } catch (error) {
      renderFormMessage("error", error.message || "전송 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      isSubmitting = false;
      submitButton.disabled = false;
    submitButton.textContent = "문의 보내기";
    }
  });

  submitButton.disabled = false;
})();
