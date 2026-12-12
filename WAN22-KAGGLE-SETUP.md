# Aayat Boost — Wan 2.2 Image-to-Video Setup

This guide is for generating short product-ad clips from the Aayat Boost concept pack image using open-source ComfyUI + Wan 2.2 on a remote Kaggle GPU. It is designed to be opened from an Android phone; the phone is only the controller, not the machine running the model.

## Recommended starting point

Use the community Kaggle notebook:
- Repository: https://github.com/indiser/comfyui-kaggle-setup
- Notebook: `comfy-kaggle-video-generation.ipynb`
- Workflow: `wan22_5b_img2video_api.json`

The notebook's README describes Wan 2.2 TI2V-5B image-to-video, a T4 GPU option, and the required model downloads. Kaggle GPU availability and quota depend on the account. This is community-maintained code, not an official Kaggle or Wan notebook; inspect it before running.

## Steps

1. Open https://www.kaggle.com/code and sign in.
2. Import `comfy-kaggle-video-generation.ipynb` from the repository above (or download it from GitHub and upload it to Kaggle).
3. In notebook settings, select GPU (T4 if offered) and enable Internet.
4. If the notebook requires a Hugging Face token, create a read-only token and add it through Kaggle Secrets as `HF_TOKEN`. Never put the token directly in a notebook cell or commit it to GitHub.
5. Run the notebook cells in order. Wait for the ComfyUI access URL printed by the notebook.
6. Open ComfyUI using that URL. Load `wan22_5b_img2video_api.json`.
7. Upload the Aayat Boost concept image as the start image (the upstream workflow expects `start.png`, or change the Load Image node to the uploaded filename).
8. Enter the prompt below and queue the workflow.
9. Download the generated MP4 and assemble several clips into the final 8-second ad.

## Aayat Boost image-to-video prompt

Premium photorealistic hydration product commercial. Preserve the exact uploaded AAYAT BOOST ORS sachet design, typography, colours and proportions. The sachet stands upright in a luxurious dark teal studio environment. A dramatic crystal-clear water splash flows in slow motion behind the product, tiny water droplets sparkle under cinematic studio lighting. The camera makes a smooth, slow push-in towards the sachet. Realistic metallic packaging reflections, premium product photography, physically realistic water, sharp product focus, elegant commercial cinematography. Keep the sachet text unchanged and readable. No extra products, no additional text, no distorted packaging.

## Negative prompt

misspelled text, altered logo, changed packaging, duplicate sachets, extra labels, warped packet, deformed product, blurry product, low resolution, flicker, jitter, cartoon, illustration, watermark, subtitles, extra text.

## Important limits and safety

- Open-source code and model weights do not mean GPU compute is free or unlimited.
- Kaggle may have no GPU available or may enforce usage quotas. If the GPU option is unavailable, stop rather than enabling a paid service.
- The 5B model still downloads several large model files and may take time.
- A generated clip may alter small package text. Treat the concept image as a visual reference, not approved commercial packaging. Replace it with the actual approved label before publishing.
- Do not add dosage, water-volume instructions, health benefits, or medical claims unless they match the approved product label and applicable regulations.
- Review notebook code before execution. Never commit API tokens, passwords, or private credentials.

## Source links

- Wan 2.2: https://github.com/Wan-Video/Wan2.2
- ComfyUI: https://github.com/comfyanonymous/ComfyUI
- Kaggle ComfyUI notebook collection: https://github.com/indiser/comfyui-kaggle-setup
- ComfyUI Wan 2.2 documentation: https://docs.comfy.org/tutorials/video/wan/wan2_2
