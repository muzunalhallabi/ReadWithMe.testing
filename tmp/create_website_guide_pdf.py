from __future__ import annotations

import html
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LIBS = ROOT / "tmp" / "pdf-libs"
if LIBS.exists():
    sys.path.insert(0, str(LIBS))

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    BaseDocTemplate,
    Flowable,
    Frame,
    KeepTogether,
    ListFlowable,
    ListItem,
    PageBreak,
    Paragraph,
    Preformatted,
    Spacer,
    Table,
    TableStyle,
)

SOURCE = ROOT / "WEBSITE-GUIDE.md"
OUTPUT = ROOT / "output" / "pdf" / "Read-With-Me-Website-Guide.pdf"
PAGE_WIDTH, PAGE_HEIGHT = A4
MARGIN_X = 18 * mm
MARGIN_TOP = 18 * mm
MARGIN_BOTTOM = 18 * mm
CONTENT_WIDTH = PAGE_WIDTH - 2 * MARGIN_X

INK = colors.HexColor("#392d28")
WINE = colors.HexColor("#74464a")
PARCHMENT = colors.HexColor("#f7f0e6")
SAGE = colors.HexColor("#6b8068")
GOLD = colors.HexColor("#b28347")
MUTED = colors.HexColor("#8f7d6c")
BORDER = colors.HexColor("#ded2c1")
LIGHT = colors.HexColor("#fffaf3")


def register_fonts() -> tuple[str, str, str]:
    font_dir = Path(r"C:\Windows\Fonts")
    regular = font_dir / "georgia.ttf"
    bold = font_dir / "georgiab.ttf"
    italic = font_dir / "georgiai.ttf"
    if regular.exists() and bold.exists() and italic.exists():
        pdfmetrics.registerFont(TTFont("GuideSerif", str(regular)))
        pdfmetrics.registerFont(TTFont("GuideSerifBold", str(bold)))
        pdfmetrics.registerFont(TTFont("GuideSerifItalic", str(italic)))
        return "GuideSerif", "GuideSerifBold", "GuideSerifItalic"
    return "Times-Roman", "Times-Bold", "Times-Italic"


SERIF, SERIF_BOLD, SERIF_ITALIC = register_fonts()


class BookWall(Flowable):
    colors_list = ["#557c76", "#ba6a72", "#356e79", "#b28347", "#5f7b61", "#8c5e59", "#52648d"]

    def __init__(self, width: float, height: float = 132):
        super().__init__()
        self.width = width
        self.height = height

    def wrap(self, available_width, available_height):
        return self.width, self.height

    def draw(self):
        canvas = self.canv
        book_w = 30
        book_h = 86
        gap = 13
        start_x = (self.width - (book_w * 7 + gap * 6)) / 2
        offsets = [15, 0, 20, 5, 13, 0, 18]
        rotations = [-5, 2, -2, 4, -3, 3, -4]
        for index, color in enumerate(self.colors_list):
            canvas.saveState()
            x = start_x + index * (book_w + gap) + book_w / 2
            y = 15 + offsets[index]
            canvas.translate(x, y)
            canvas.rotate(rotations[index])
            canvas.setFillColor(colors.HexColor(color))
            canvas.roundRect(-book_w / 2, 0, book_w, book_h, 2, fill=1, stroke=0)
            canvas.setFillColor(colors.Color(1, 1, 1, alpha=0.25))
            canvas.rect(-book_w / 2 + 3, 0, 3, book_h, fill=1, stroke=0)
            canvas.setFillColor(colors.white)
            canvas.setFont(SERIF_BOLD, 7)
            canvas.drawCentredString(0, book_h - 18, "READ")
            canvas.setFont(SERIF, 5.8)
            canvas.drawCentredString(0, book_h - 27, "WITH ME")
            canvas.setFillColor(colors.Color(1, 1, 1, alpha=0.42))
            canvas.rect(-book_w / 2 + 7, 19, book_w - 14, 24, fill=1, stroke=0)
            canvas.restoreState()


class GuideTemplate(BaseDocTemplate):
    def __init__(self, filename: str, **kwargs):
        super().__init__(filename, **kwargs)
        frame = Frame(MARGIN_X, MARGIN_BOTTOM, CONTENT_WIDTH, PAGE_HEIGHT - MARGIN_TOP - MARGIN_BOTTOM, id="body")
        self.addPageTemplates([__import__("reportlab.platypus", fromlist=["PageTemplate"]).PageTemplate(id="guide", frames=[frame], onPage=self.draw_header_footer)])

    def draw_header_footer(self, canvas, doc):
        canvas.saveState()
        if doc.page > 1:
            canvas.setStrokeColor(BORDER)
            canvas.setLineWidth(0.5)
            canvas.line(MARGIN_X, PAGE_HEIGHT - 12 * mm, PAGE_WIDTH - MARGIN_X, PAGE_HEIGHT - 12 * mm)
            canvas.setFillColor(WINE)
            canvas.setFont(SERIF_BOLD, 8)
            canvas.drawString(MARGIN_X, PAGE_HEIGHT - 9 * mm, "READ WITH ME")
            canvas.setFillColor(MUTED)
            canvas.setFont("Helvetica", 7.5)
            canvas.drawRightString(PAGE_WIDTH - MARGIN_X, PAGE_HEIGHT - 9 * mm, "Website guide")
        canvas.setStrokeColor(BORDER)
        canvas.line(MARGIN_X, 11 * mm, PAGE_WIDTH - MARGIN_X, 11 * mm)
        canvas.setFillColor(MUTED)
        canvas.setFont("Helvetica", 7.5)
        canvas.drawString(MARGIN_X, 7 * mm, "Read With Me - local demo library")
        canvas.drawRightString(PAGE_WIDTH - MARGIN_X, 7 * mm, f"Page {doc.page}")
        canvas.restoreState()


styles = getSampleStyleSheet()
styles.add(ParagraphStyle(
    name="CoverTitle", parent=styles["Title"], fontName=SERIF_BOLD, fontSize=33,
    leading=37, textColor=INK, alignment=TA_CENTER, spaceAfter=12,
))
styles.add(ParagraphStyle(
    name="CoverSubtitle", parent=styles["BodyText"], fontName=SERIF_ITALIC, fontSize=15,
    leading=21, textColor=MUTED, alignment=TA_CENTER, spaceAfter=25,
))
styles.add(ParagraphStyle(
    name="H1Guide", parent=styles["Heading1"], fontName=SERIF_BOLD, fontSize=19,
    leading=24, textColor=INK, spaceBefore=15, spaceAfter=9, keepWithNext=True,
))
styles.add(ParagraphStyle(
    name="H2Guide", parent=styles["Heading2"], fontName=SERIF_BOLD, fontSize=13,
    leading=17, textColor=WINE, spaceBefore=12, spaceAfter=6, keepWithNext=True,
))
styles.add(ParagraphStyle(
    name="BodyGuide", parent=styles["BodyText"], fontName="Helvetica", fontSize=9.1,
    leading=13.2, textColor=INK, spaceAfter=7,
))
styles.add(ParagraphStyle(
    name="QuoteGuide", parent=styles["BodyText"], fontName=SERIF_ITALIC, fontSize=11,
    leading=16, textColor=INK, backColor=colors.HexColor("#fbf4e9"),
    borderColor=BORDER, borderWidth=0.7, borderPadding=12, spaceBefore=8, spaceAfter=10,
))
styles.add(ParagraphStyle(
    name="TableCell", parent=styles["BodyText"], fontName="Helvetica", fontSize=6.7,
    leading=8.3, textColor=INK,
))
styles.add(ParagraphStyle(
    name="TableHead", parent=styles["BodyText"], fontName="Helvetica-Bold", fontSize=6.7,
    leading=8.3, textColor=colors.white,
))
styles.add(ParagraphStyle(
    name="CodeGuide", parent=styles["Code"], fontName="Courier", fontSize=7.8,
    leading=10, backColor=colors.HexColor("#f2eadf"), borderColor=BORDER,
    borderWidth=0.5, borderPadding=8, spaceAfter=8,
))


def inline_markup(value: str) -> str:
    value = html.escape(value.strip())
    value = re.sub(r"`([^`]+)`", r'<font name="Courier" color="#74464a">\1</font>', value)
    value = re.sub(r"\*\*([^*]+)\*\*", r"<b>\1</b>", value)
    value = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<link href="\2" color="#74464a">\1</link>', value)
    return value


def make_table(rows: list[list[str]]) -> Table:
    ncols = len(rows[0])
    if ncols == 7:
        widths = [34, 56, 112, 108, 108, 42, 42]
    elif ncols == 5:
        widths = [23, 160, 125, 105, 115]
    elif ncols == 4:
        widths = [104, 152, 152, 124]
    elif ncols == 3:
        widths = [135, 195, 202]
    elif ncols == 2:
        widths = [162, 370]
    else:
        widths = [CONTENT_WIDTH / ncols] * ncols
    converted = []
    for row_index, row in enumerate(rows):
        style = styles["TableHead"] if row_index == 0 else styles["TableCell"]
        converted.append([Paragraph(inline_markup(cell), style) for cell in row])
    table = Table(converted, colWidths=widths, repeatRows=1, hAlign="LEFT")
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), WINE),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("GRID", (0, 0), (-1, -1), 0.35, BORDER),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 4),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [LIGHT, colors.HexColor("#f8f2e9")]),
    ]))
    return table


def parse_markdown(text: str):
    story = []
    lines = text.splitlines()
    index = 0
    first_title = True
    while index < len(lines):
        line = lines[index]
        if line.startswith("# "):
            if first_title:
                first_title = False
            else:
                story.append(Paragraph(inline_markup(line[2:]), styles["H1Guide"]))
            index += 1
            continue
        if line.startswith("## "):
            heading = line[3:]
            if heading.startswith("15. Current limitations"):
                story.append(PageBreak())
            story.append(Paragraph(inline_markup(heading), styles["H1Guide"]))
            index += 1
            continue
        if line.startswith("### "):
            story.append(Paragraph(inline_markup(line[4:]), styles["H2Guide"]))
            index += 1
            continue
        if line.startswith("```"):
            index += 1
            code_lines = []
            while index < len(lines) and not lines[index].startswith("```"):
                code_lines.append(lines[index])
                index += 1
            story.append(Preformatted("\n".join(code_lines), styles["CodeGuide"]))
            index += 1
            continue
        if line.startswith("| ") and "|" in line[2:]:
            rows = []
            while index < len(lines) and lines[index].startswith("|"):
                cells = [cell.strip() for cell in lines[index].strip().strip("|").split("|")]
                if not all(re.fullmatch(r"-+", cell.replace(":", "").strip()) for cell in cells):
                    rows.append(cells)
                index += 1
            if rows:
                story.append(Spacer(1, 2))
                story.append(make_table(rows))
                story.append(Spacer(1, 8))
            continue
        if line.startswith("- "):
            items = []
            while index < len(lines) and lines[index].startswith("- "):
                items.append(ListItem(Paragraph(inline_markup(lines[index][2:]), styles["BodyGuide"]), leftIndent=12))
                index += 1
            story.append(ListFlowable(items, bulletType="bullet", start="circle", leftIndent=18, bulletFontSize=7, spaceAfter=7))
            continue
        if re.match(r"\d+\. ", line):
            items = []
            start = int(line.split(".", 1)[0])
            while index < len(lines) and re.match(r"\d+\. ", lines[index]):
                items.append(ListItem(Paragraph(inline_markup(re.sub(r"^\d+\. ", "", lines[index])), styles["BodyGuide"]), leftIndent=12))
                index += 1
            story.append(ListFlowable(items, bulletType="1", start=start, leftIndent=18, bulletFontSize=7, spaceAfter=7))
            continue
        if line.startswith("> "):
            story.append(Paragraph(inline_markup(line[2:]), styles["QuoteGuide"]))
            index += 1
            continue
        if not line.strip():
            index += 1
            continue
        paragraph_lines = [line.strip()]
        index += 1
        while index < len(lines):
            next_line = lines[index]
            if (not next_line.strip() or next_line.startswith("#") or next_line.startswith("|") or next_line.startswith("- ")
                    or next_line.startswith("```") or re.match(r"\d+\. ", next_line) or next_line.startswith("> ")):
                break
            paragraph_lines.append(next_line.strip())
            index += 1
        story.append(Paragraph(inline_markup(" ".join(paragraph_lines)), styles["BodyGuide"]))
    return story


def build_pdf():
    if not SOURCE.exists():
        raise FileNotFoundError(SOURCE)
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    doc = GuideTemplate(
        str(OUTPUT),
        pagesize=A4,
        leftMargin=MARGIN_X,
        rightMargin=MARGIN_X,
        topMargin=MARGIN_TOP,
        bottomMargin=MARGIN_BOTTOM,
        title="Read With Me - Website Guide",
        author="Read With Me",
    )
    story = [
        Spacer(1, 37 * mm),
        Paragraph("Read With Me", styles["CoverTitle"]),
        Paragraph("Complete website guide", styles["CoverSubtitle"]),
        BookWall(CONTENT_WIDTH),
        Spacer(1, 12 * mm),
        Paragraph("A complete handoff covering the product, visual system, features, demo data, local persistence, accessibility, automation, and testing status.", styles["BodyGuide"]),
        Spacer(1, 7 * mm),
        Paragraph("Local front-end demo library", ParagraphStyle("CoverSmall", parent=styles["BodyGuide"], alignment=TA_CENTER, textColor=MUTED, fontSize=9)),
        PageBreak(),
    ]
    story.extend(parse_markdown(SOURCE.read_text(encoding="utf-8")))
    doc.build(story)
    print(OUTPUT)


if __name__ == "__main__":
    build_pdf()
