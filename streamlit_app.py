import streamlit as st

# --- Streamlit page config ---
st.set_page_config(page_title="Travel Explorer - Aman Pandey", layout="wide")

# --- Load CSS ---
with open("style.css") as f:
    st.markdown(f"<style>{f.read()}</style>", unsafe_allow_html=True)

# --- Load HTML ---
with open("index.html", "r", encoding="utf-8") as f:
    html_code = f.read()

# --- Inject JS via iframe ---
st.components.v1.html(
    html_code,
    height=1200,  # Adjust height if needed
    scrolling=True,
)
