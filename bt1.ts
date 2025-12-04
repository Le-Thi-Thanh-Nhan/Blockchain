import { Blockfrost, Lucid, Crypto } from "https://deno.land/x/lucid/mod.ts";

// Provider selection
// There are multiple builtin providers you can choose from in Lucid.

// Blockfrost

const lucid = new Lucid({
  provider: new Blockfrost(
    "https://cardano-preview.blockfrost.io/api/v0",
    "previewtTlKFJx44Gl7uhKk7RRK9VQWaR45W6uR",
  ),
});
console.log(lucid);

const seed = "fish oyster trust farm absorb way mandate remain cause sentence knock draw output onion amazing quit color disorder pattern cabin holiday differ category figure"
lucid.selectWalletFromSeed(seed);
console.log(lucid);

// Get address
const address = await lucid.wallet.address(); // Bech32 address
console.log (`Đ/c ví gửi:  ${address}`);   //Hiện thị địa chỉ ví

const utxos = await lucid.utxosAt(address);
console.log(utxos);

const utxo=utxos[0];
console.log(utxo) //hiển thị 1 UTxO
console.log (`lovelace: ${utxo.assets.lovelace}`) //hiển thị 1 UTxO

//lấy thông tin assets từ UTxO
const assets = utxo.assets;

//Hiển thị toàn bộ thông tin tài sản và giá trị của chúng
for (const assetsname in assets) {
    console.log(`Assetsname: ${assetsname}, Value: ${assets[assetsname]}`);
}

// Query scriptUtxo
const [scriptUtxo] = await lucid.utxosAt("addr_test1wrv8xtfuwyfsq2zhur8es0aw4pq6uz73um8a4507dj6wkqc4yccnh");
console.log(scriptUtxo)

const datum = await lucid.datumOf(scriptUtxo);
console.log(datum)

//đọc datum từ hash
const datumcbor = await lucid.provider.getDatum("602ca110fe0b1874444086afb8e9e98ecf4372ff7cf44268531249bf793c9065");
console.log (`datum: ${datumcbor}`)

// Lây thông tin protocol parameters
const protocolParameters = await lucid.provider.getProtocolParameters(); 
console.log(protocolParameters)


// --- LỆNH TẠO, KÝ VÀ GỬI GIAO DỊCH 

// // Create transaction
// const tx = await lucid.newTx()
//     .payTo("addr_test1qq9mrj6gxeny2cl99thrd6wvv3vr8n3tvtxa78jgdxegjp3p4neh4ew5j446xthascrs6t6k3x48jqum62yq06gf8wkslw2scz", { lovelace: 1000000n }) 
//     .commit();

// console.log(`tx: ${tx}`); //hiển thị tx


// // Sign transaction
// const signedTx = await tx.sign().commit();
// console.log(`signedTx: ${signedTx}`); //hiển thị tx

// // Submit transaction
// const txHash = await signedTx.submit();

// // Print transaction hash
// console.log(`Mã giao dịch là: ${txHash}`);

const toAddress = "addr_test1qq9mrj6gxeny2cl99thrd6wvv3vr8n3tvtxa78jgdxegjp3p4neh4ew5j446xthascrs6t6k3x48jqum62yq06gf8wkslw2scz"
const amount = 3000000n;
const metadata = {msg: ["Hello C2VN_BK02. This is metadata 674"]};

const tx = await lucid.newTx()
.payTo(toAddress, {lovelace: amount})
.attachMetadata(674, metadata)
.commit();

const signedTx = await tx.sign().commit();
const txHash = await signedTx.submit();
console.log(`Mã giao dịch là: ${txHash}`);

