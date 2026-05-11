import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { QRCodeCanvas } from "qrcode.react";

function App() {

const [type, setType] = useState("url");
const [paymentType, setPaymentType] = useState("dana");
const [data, setData] = useState("");
const [qrValue, setQrValue] = useState("");

const getPlaceholder = () => {

if(type==="payment") return "Masukkan nominal pembayaran";
if(type==="whatsapp") return "Masukkan nomor WhatsApp";
if(type==="url") return "Masukkan link website";
if(type==="email") return "Masukkan alamat email";
if(type==="register") return "Masukkan link form pendaftaran";
if(type==="text") return "Masukkan text bebas";

};

const generateQR = () => {

let finalData = data;

/* WEBSITE */
if(type==="url"){
finalData=data;
}

/* PAYMENT */
if(type==="payment"){

if(paymentType==="dana"){
finalData=`https://link.dana.id/minta?amount=${data}`;
}

if(paymentType==="bsi"){
finalData=`https://www.bankbsi.co.id/payment?amount=${data}`;
}

if(paymentType==="bca"){
finalData=`https://m.klikbca.com/payment?amount=${data}`;
}

if(paymentType==="bri"){
finalData=`https://ib.bri.co.id/payment?amount=${data}`;
}

}

/* PENDAFTARAN */
if(type==="register"){
finalData=data;
}

/* WA */
if(type==="whatsapp"){
finalData=`https://wa.me/${data}`;
}

/* EMAIL */
if(type==="email"){
finalData=`mailto:${data}`;
}

/* TEXT */
if(type==="text"){
finalData=data;
}

setQrValue(finalData);

};

return (

<div className="container py-5">

<h1 className="text-center mb-4">
Universal QR Generator React
</h1>

<div className="card p-4 shadow mx-auto"
style={{maxWidth:"700px"}}>

<label>Pilih Jenis QR</label>

<select
className="form-control mb-3"
value={type}
onChange={(e)=>setType(e.target.value)}
>
<option value="url">Website</option>
<option value="payment">Payment</option>
<option value="register">Pendaftaran</option>
<option value="whatsapp">WhatsApp</option>
<option value="email">Email</option>
<option value="text">Text</option>
</select>

{type==="payment" && (
<select
className="form-control mb-3"
value={paymentType}
onChange={(e)=>setPaymentType(e.target.value)}
>
<option value="dana">DANA</option>
<option value="bsi">BSI</option>
<option value="bca">BCA</option>
<option value="bri">BRI</option>
</select>
)}

<input
className="form-control mb-3"
value={data}
onChange={(e)=>setData(e.target.value)}
placeholder={getPlaceholder()}
/>

<button
className="btn btn-primary w-100"
onClick={generateQR}
>
Generate QR
</button>

<div className="text-center mt-4">

{qrValue && (
<QRCodeCanvas
value={qrValue}
size={250}
/>
)}

</div>

</div>

</div>

);

}

export default App;