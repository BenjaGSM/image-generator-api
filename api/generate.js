export default async function handler(req, res) {
  const { subject, complexity } = req.body;

  const complexityMap = {
    low: "minimal detail, thick lines",
    medium: "moderate detail",
    high: "intricate detail, fine cuts"
  };

  const prompt = `
  plasma cut metal wall art,
  black silhouette,
  clean vector lines,
  no shading,
  white background,
  centered composition,
  subject: ${subject},
  ${complexityMap[complexity]}
  `;

  const response = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-image-1",
      prompt: prompt,
      size: "1024x1024"
    })
  });

  const data = await response.json();

  res.status(200).json({
    image: data.data[0].url
  });
}
