export const ESEWA_TEST = {
  PAYMENT_URL: "https://rc-epay.esewa.com.np/api/epay/main/v2/form",
  MERCHANT_CODE: "EPAYTEST",
  SECRET_KEY: "8gBm/:&EnhH.1/q",
  ESEWA_ID: "9806800001",
  PASSWORD: "Nepal@123",
  MPIN: "1122",
  OTP_TOKEN: "123456",
};

const generateTransactionUuid = () => {
  const now = new Date();
  const datePart = now.toISOString().slice(2, 10).replace(/-/g, "");
  const timePart = `${now.getHours()}${now.getMinutes()}${now.getSeconds()}`;
  return `${datePart}-${timePart}-${Math.random().toString(36).slice(2, 8)}`;
};

export const generateEsewaSignature = async (
  totalAmount,
  transactionUuid,
  productCode,
  secretKey
) => {
  const message = `total_amount=${totalAmount},transaction_uuid=${transactionUuid},product_code=${productCode}`;
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secretKey),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(message)
  );
  return btoa(String.fromCharCode(...new Uint8Array(signature)));
};

export const initiateEsewaPayment = async (amount, successUrl, failureUrl) => {
  const totalAmount = Number(amount).toFixed(2);
  const transactionUuid = generateTransactionUuid();
  const signature = await generateEsewaSignature(
    totalAmount,
    transactionUuid,
    ESEWA_TEST.MERCHANT_CODE,
    ESEWA_TEST.SECRET_KEY
  );

  const form = document.createElement("form");
  form.method = "POST";
  form.action = ESEWA_TEST.PAYMENT_URL;

  const fields = {
    amount: totalAmount,
    tax_amount: "0",
    total_amount: totalAmount,
    transaction_uuid: transactionUuid,
    product_code: ESEWA_TEST.MERCHANT_CODE,
    product_service_charge: "0",
    product_delivery_charge: "0",
    success_url: successUrl,
    failure_url: failureUrl,
    signed_field_names: "total_amount,transaction_uuid,product_code",
    signature,
  };

  Object.entries(fields).forEach(([name, value]) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    form.appendChild(input);
  });

  document.body.appendChild(form);
  form.submit();
  document.body.removeChild(form);
};
