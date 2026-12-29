<p align="center">
  <img src="./assets/readme-hero.svg" width="100%" alt="ewise-ltts — Project Banner" />
</p>

# ewise-ltts — Multi-Module Prototype Suite

## Detailed Summary

Collection of four standalone web/Python prototypes: **NearbyFacilityLocator** (Streamlit/Python mapping with `output_data.csv` and `List_of_E-waste_Recycler.pdf`), **Questionnaire** (`streamlit_app.py`), **VideoCall** (Agora RTC JavaScript app), and **Website_Chat** (`Chat3/`, `Ewise-1/`).

## Architecture / Flow Diagram

```mermaid
flowchart LR
  LOC["NearbyFacilityLocator (map.py + CSV)"]
  Q["Questionnaire (streamlit_app.py)"]
  VC["VideoCall (AgoraRTC JS)"]
  CHAT["Website_Chat (Chat3 / Ewise-1)"]
```

## Process Flow

```mermaid
flowchart LR
  A["1. Choose module directory"] --> B["2. Install module requirements.txt (for Python apps)"]
  B --> C["3. Launch Streamlit or open VideoCall index.html"]
```

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Python Apps** | Python, Streamlit (`NearbyFacilityLocator`, `Questionnaire`) |
| **Real-Time Video** | JavaScript, HTML, CSS, AgoraRTC (`VideoCall/`) |
| **Chat Modules** | `Website_Chat/Chat3/`, `Website_Chat/Ewise-1/` |
