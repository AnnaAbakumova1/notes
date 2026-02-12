from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

notes = []


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/add_note", methods=["POST"])
def add_note():
    data = request.get_json()
    text = data.get("text", "").strip()
    if text:
        notes.append(text)
    return jsonify({"ok": True})


@app.route("/get_notes")
def get_notes():
    return jsonify(notes)


if __name__ == "__main__":
    app.run(debug=True)
