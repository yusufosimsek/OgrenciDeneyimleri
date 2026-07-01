import os
import re
import json
import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go

# Set page layout and title
st.set_page_config(
    page_title="Öğrenci Deneyimleri - Veri Dashboard'u",
    page_icon="⏳",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom css for brand matching
st.markdown("""
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800&display=swap');
        
        * {
            font-family: 'Outfit', sans-serif;
        }
        
        .main-title {
            font-weight: 800;
            color: #85b7eb;
            font-size: 2.5rem;
            margin-bottom: 5px;
        }
        
        .sub-title {
            color: #b8cce4;
            font-size: 1.1rem;
            margin-bottom: 25px;
            font-weight: 400;
        }
        
        .stat-card {
            background-color: #0c1626;
            border: 1px solid rgba(133, 183, 235, 0.15);
            padding: 20px;
            border-radius: 10px;
            text-align: center;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        }
        
        .stat-val {
            font-size: 2.2rem;
            font-weight: 800;
            color: #85b7eb;
        }
        
        .stat-label {
            font-size: 0.9rem;
            color: #b8cce4;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-top: 5px;
        }
        
        .research-details-box {
            background-color: #0c1626;
            border-left: 4px solid #185fa5;
            padding: 20px;
            border-radius: 5px;
            margin-bottom: 20px;
        }
    </style>
""", unsafe_allow_html=True)

@st.cache_data
def load_data_from_app_js():
    if not os.path.exists("app.js"):
        return []
        
    with open("app.js", "r", encoding="utf-8") as f:
        content = f.read()
    
    researches = []
    # Split by the unique ID prefix for researches
    blocks = content.split("id: 'res-")
    
    for block in blocks[1:]:
        # Extract the research ID
        res_id = "res-" + block.split("'")[0]
        
        # Clean title
        title_match = re.search(r"title:\s*['\"](.*?)['\"],", block)
        title = title_match.group(1) if title_match else ""
        
        # Clean date
        date_match = re.search(r"date:\s*['\"](.*?)['\"],", block)
        date = date_match.group(1) if date_match else ""
        
        # Clean tags
        tags_match = re.search(r"tags:\s*\[(.*?)\]", block)
        tags = []
        if tags_match:
            tags = [t.strip().strip("'").strip('"') for t in tags_match.group(1).split(',')]
            
        # Clean summary
        summary_match = re.search(r"summary:\s*['\"](.*?)['\"],", block)
        summary = summary_match.group(1) if summary_match else ""
        
        # Clean isDraft status
        is_draft = False
        is_draft_match = re.search(r"isDraft:\s*(true|false)", block)
        if is_draft_match:
            is_draft = is_draft_match.group(1) == "true"
            
        # Parse interactive charts data
        charts = []
        charts_section_match = re.search(r"charts:\s*\[(.*?)\]\s*(?:,|\n\s*att|\n\s*gallery|\n\s*\})", block, re.DOTALL)
        if charts_section_match:
            charts_content = charts_section_match.group(1)
            # Find chart objects
            chart_blocks = re.findall(
                r"\{\s*title:\s*['\"](.*?)['\"],\s*type:\s*['\"](.*?)['\"],\s*labels:\s*\[(.*?)\]\s*,\s*values:\s*\[(.*?)\]\s*\}", 
                charts_content, 
                re.DOTALL
            )
            for cb in chart_blocks:
                labels = [l.strip().strip("'").strip('"') for l in cb[2].split(',')]
                # Parse values to numbers
                values = []
                for val in cb[3].split(','):
                    try:
                        values.append(float(val.strip()))
                    except ValueError:
                        pass
                
                charts.append({
                    "title": cb[0],
                    "type": cb[1],
                    "labels": labels,
                    "values": values
                })
        
        # Parse attachments
        attachments = []
        attachments_match = re.search(r"attachments:\s*\[(.*?)\]\s*(?:,|\n\s*\})", block, re.DOTALL)
        if attachments_match:
            att_content = attachments_match.group(1)
            # Extract attachment details
            att_blocks = re.findall(r"title:\s*['\"](.*?)['\"].*?fileName:\s*['\"](.*?)['\"]", att_content, re.DOTALL)
            for ab in att_blocks:
                attachments.append({
                    "title": ab[0],
                    "fileName": ab[1]
                })

        # Parse detailed markdown content
        content_text = ""
        content_match = re.search(r"content:\s*'(.*?)',\s*fileUrl", block, re.DOTALL)
        if not content_match:
            content_match = re.search(r'content:\s*"(.*?)",\s*fileUrl', block, re.DOTALL)
        if content_match:
            content_text = content_match.group(1).replace('\\n', '\n')

        researches.append({
            "id": res_id,
            "title": title,
            "date": date,
            "tags": tags,
            "summary": summary,
            "content": content_text,
            "charts": charts,
            "attachments": attachments,
            "isDraft": is_draft
        })
    return researches

def load_researches():
    loaded_from = "Varsayılan (app.js)"
    researches = []
    
    if os.path.exists("ogrenci_deneyimleri_db.json"):
        try:
            with open("ogrenci_deneyimleri_db.json", "r", encoding="utf-8") as f:
                data = json.load(f)
            researches = data.get("researches", [])
            loaded_from = "Dışa Aktarılan Veritabanı (ogrenci_deneyimleri_db.json)"
        except Exception as e:
            st.sidebar.warning(f"Dışa aktarılan dosya okunamadı: {e}. Varsayılan veriler yükleniyor.")
            researches = load_data_from_app_js()
    else:
        researches = load_data_from_app_js()
        
    # Filter out draft researches and researches that contain '(Taslak)' in their title
    filtered = []
    for r in researches:
        title = r.get("title", "")
        is_draft_flag = r.get("isDraft", False)
        # Check both the database status flag and if "taslak" is written in the title
        if is_draft_flag or "taslak" in title.lower():
            continue
        filtered.append(r)
        
    return filtered, loaded_from

# Sidebar layout
st.sidebar.markdown("<h2 style='text-align: center; color: #85b7eb;'>⏳ Öğrenci Deneyimleri</h2>", unsafe_allow_html=True)
st.sidebar.markdown("<hr style='border-color: rgba(133,183,235,0.25);'/>", unsafe_allow_html=True)

researches, source_name = load_researches()

st.sidebar.markdown("### Veri Kaynağı")
st.sidebar.info(f"**Yüklenen:** {source_name}")

st.sidebar.markdown("""
### Nasıl Güncellenir?
Yönetim panelinin **İstatistikler & Ayarlar** sekmesinden **Veritabanını JSON Olarak Dışa Aktar** butonuna basarak güncel veritabanını indirin. İndirilen `ogrenci_deneyimleri_db.json` dosyasını bu proje dizinine taşıyıp sayfayı yenileyin.
""")

if st.sidebar.button("Verileri Yeniden Yükle"):
    st.cache_data.clear()
    st.rerun()

# Main header layout
st.markdown("<h1 class='main-title'>⏳ Öğrenci Deneyimleri Araştırma Dashboard'u</h1>", unsafe_allow_html=True)
st.markdown("<p class='sub-title'>Aktif bilimsel araştırmaların veri analizleri ve görsel bulguları</p>", unsafe_allow_html=True)

if not researches:
    st.warning("Gösterilecek taslak olmayan aktif bir araştırma bulunamadı.")
else:
    # Set up main tabs
    tab_summary, tab_details = st.tabs(["📊 Genel Analiz", "🔍 Bireysel Rapor & Veriler"])
    
    # ------------------ TAB 1: GENERAL ANALYTICS ------------------
    with tab_summary:
        st.markdown("### Platform Genel Durumu")
        
        # High-level metrics row
        total_res = len(researches)
        all_tags = []
        total_attachments = 0
        total_charts = 0
        
        for r in researches:
            all_tags.extend(r.get("tags", []))
            total_attachments += len(r.get("attachments", []))
            total_charts += len(r.get("charts", []))
            
        unique_tags = set(all_tags)
        
        col1, col2, col3, col4 = st.columns(4)
        with col1:
            st.markdown(f"<div class='stat-card'><div class='stat-val'>{total_res}</div><div class='stat-label'>Aktif Araştırma</div></div>", unsafe_allow_html=True)
        with col2:
            st.markdown(f"<div class='stat-card'><div class='stat-val'>{len(unique_tags)}</div><div class='stat-label'>Farklı Etiket/Konu</div></div>", unsafe_allow_html=True)
        with col3:
            st.markdown(f"<div class='stat-card'><div class='stat-val'>{total_charts}</div><div class='stat-label'>Veri Grafiği</div></div>", unsafe_allow_html=True)
        with col4:
            st.markdown(f"<div class='stat-card'><div class='stat-val'>{total_attachments}</div><div class='stat-label'>Ek Rapor/Veri Seti</div></div>", unsafe_allow_html=True)
            
        st.markdown("<br/><hr style='border-color: rgba(255,255,255,0.05);'/><br/>", unsafe_allow_html=True)
        
        # Two-column visual layout
        col_left, col_right = st.columns(2)
        
        with col_left:
            st.markdown("#### En Sık Kullanılan Etiketler")
            tag_counts = pd.Series(all_tags).value_counts().reset_index()
            tag_counts.columns = ['Etiket', 'Araştırma Sayısı']
            
            fig_tags = px.bar(
                tag_counts.head(10), 
                y='Etiket', 
                x='Araştırma Sayısı',
                orientation='h',
                color='Araştırma Sayısı',
                color_continuous_scale="Blues",
                text_auto=True
            )
            fig_tags.update_layout(
                paper_bgcolor='rgba(0,0,0,0)',
                plot_bgcolor='rgba(0,0,0,0)',
                font_color='#b8cce4',
                showlegend=False,
                xaxis=dict(gridcolor='rgba(255,255,255,0.05)'),
                yaxis=dict(autorange="reversed")
            )
            st.plotly_chart(fig_tags, use_container_width=True)
            
        with col_right:
            st.markdown("#### Zaman Çizelgesine Göre Araştırma Dağılımı")
            dates = [r.get("date", "") for r in researches if r.get("date", "")]
            df_dates = pd.DataFrame({"Tarih": pd.to_datetime(dates)})
            df_dates['Yıl-Ay'] = df_dates['Tarih'].dt.to_period('M').astype(str)
            date_counts = df_dates['Yıl-Ay'].value_counts().sort_index().reset_index()
            date_counts.columns = ['Dönem', 'Araştırma Sayısı']
            
            fig_dates = px.line(
                date_counts, 
                x='Dönem', 
                y='Araştırma Sayısı', 
                markers=True,
                line_shape='spline'
            )
            fig_dates.update_traces(line_color='#85b7eb', marker=dict(size=8, color='#185fa5'))
            fig_dates.update_layout(
                paper_bgcolor='rgba(0,0,0,0)',
                plot_bgcolor='rgba(0,0,0,0)',
                font_color='#b8cce4',
                xaxis=dict(gridcolor='rgba(255,255,255,0.05)'),
                yaxis=dict(gridcolor='rgba(255,255,255,0.05)', beginzero=True)
            )
            st.plotly_chart(fig_dates, use_container_width=True)
            
    # ------------------ TAB 2: DETAILED ANALYSIS ------------------
    with tab_details:
        st.markdown("### Detaylı Rapor ve Grafik İnceleme")
        
        # Selectbox to pick a specific research
        res_titles = [r.get("title", "") for r in researches]
        selected_title = st.selectbox("İncelemek istediğiniz araştırmayı seçin:", res_titles)
        
        selected_res = next((r for r in researches if r.get("title", "") == selected_title), None)
        
        if selected_res:
            st.markdown("<br/>", unsafe_allow_html=True)
            st.subheader(selected_res.get("title", ""))
            
            # Metadata layout
            col_meta1, col_meta2 = st.columns([1, 4])
            with col_meta1:
                st.markdown(f"📅 **Yayın Tarihi:** `{selected_res.get('date', '')}`")
            with col_meta2:
                tags_str = " ".join([f"`{t}`" for t in selected_res.get("tags", [])])
                st.markdown(f"🏷️ **Etiketler:** {tags_str}")
                
            st.markdown("<br/>", unsafe_allow_html=True)
            
            # Content summary card
            st.markdown(f"""
                <div class='research-details-box'>
                    <strong>Araştırma Özeti:</strong><br/>
                    {selected_res.get('summary', '')}
                </div>
            """, unsafe_allow_html=True)
            
            # Tab-based splits for details vs data charts
            subtab_text, subtab_charts, subtab_files = st.tabs(["📖 Rapor İçeriği", "📊 Veri Dashboard'u", "📂 Ek Dosyalar & Bulgular"])
            
            with subtab_text:
                st.markdown("#### Detaylı Rapor Metni")
                # Format raw markdown slightly to render nicely
                content_text = selected_res.get("content", "")
                if content_text:
                    st.markdown(content_text)
                else:
                    st.info("Bu araştırmaya ait detaylı bir metin raporu eklenmemiş.")
                    
            with subtab_charts:
                st.markdown("#### Araştırma İstatistikleri ve Grafik Bulguları")
                charts_list = selected_res.get("charts", [])
                
                if not charts_list:
                    st.info("Bu araştırmaya tanımlanmış sayısal veri grafiği bulunmuyor.")
                else:
                    # Render each chart beautifully using Plotly!
                    for idx, c in enumerate(charts_list):
                        c_title = c.get("title", f"Grafik {idx+1}")
                        c_type = c.get("type", "bar").lower()
                        labels = c.get("labels", [])
                        values = c.get("values", [])
                        
                        df_chart = pd.DataFrame({
                            "Kategori": labels,
                            "Değer (%)": values
                        })
                        
                        st.markdown(f"##### {c_title}")
                        
                        # Generate interactive plotly figures based on type
                        if c_type in ['pie', 'doughnut']:
                            hole_val = 0.4 if c_type == 'doughnut' else 0.0
                            fig = px.pie(
                                df_chart, 
                                names="Kategori", 
                                values="Değer (%)", 
                                hole=hole_val,
                                color_discrete_sequence=px.colors.qualitative.Pastel
                            )
                            fig.update_traces(textposition='inside', textinfo='percent+label')
                        elif c_type == 'line':
                            fig = px.line(
                                df_chart, 
                                x="Kategori", 
                                y="Değer (%)", 
                                markers=True
                            )
                            fig.update_traces(line_color='#85b7eb', marker=dict(size=8, color='#185fa5'))
                            fig.update_layout(yaxis=dict(beginzero=True))
                        else:  # Default to Bar chart
                            fig = px.bar(
                                df_chart, 
                                x="Kategori", 
                                y="Değer (%)", 
                                color="Değer (%)",
                                color_continuous_scale="Blues",
                                text_auto=True
                            )
                            fig.update_layout(showlegend=False)
                            
                        fig.update_layout(
                            paper_bgcolor='rgba(0,0,0,0)',
                            plot_bgcolor='rgba(0,0,0,0)',
                            font_color='#b8cce4',
                            xaxis=dict(gridcolor='rgba(255,255,255,0.05)'),
                            yaxis=dict(gridcolor='rgba(255,255,255,0.05)')
                        )
                        st.plotly_chart(fig, use_container_width=True)
                        st.markdown("<br/>", unsafe_allow_html=True)
                        
            with subtab_files:
                st.markdown("#### Ek Bulgular ve İndirilebilir Kaynaklar")
                files_list = selected_res.get("attachments", [])
                
                if not files_list:
                    st.info("Bu araştırmaya eklenmiş harici dosya bulunmuyor.")
                else:
                    for f in files_list:
                        f_title = f.get("title", "Ek Dosya")
                        f_name = f.get("fileName", "dosya")
                        
                        ext = f_name.split('.')[-1].upper() if '.' in f_name else 'DOSYA'
                        
                        st.markdown(f"📁 **{f_title}** (`{f_name}` — {ext} Belgesi)")
