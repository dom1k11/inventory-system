const ACCESS_TOKEN = process.env.DROPBOX_ACCESS_TOKEN;

export async function uploadToDropbox(path: string, content: Buffer) {
  const resp = await fetch('https://content.dropboxapi.com/2/files/upload', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${ACCESS_TOKEN}`,
      'Dropbox-API-Arg': JSON.stringify({
        path: '/tickets/' + path,
        mode: 'add',
        autorename: true,
      }),
      'Content-Type': 'application/octet-stream',
    },
    body: new Uint8Array(content),
  });
  console.log('Upload to:', '/tickets/' + path);

  const text = await resp.text();
  console.log('Dropbox:', text);
}
