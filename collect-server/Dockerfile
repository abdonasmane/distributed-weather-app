# Dockerfile for Collect Server
FROM python:3.9-slim

WORKDIR /src

# Copier le code source et installer les dépendances
COPY . /src
RUN pip install -r requirements.txt

# Télécharger le script wait-for-it.sh depuis l'URL raw
RUN apt-get update && apt-get install -y curl && \
    curl -sSL https://raw.githubusercontent.com/vishnubob/wait-for-it/master/wait-for-it.sh -o /usr/local/bin/wait-for-it.sh && \
    chmod +x /usr/local/bin/wait-for-it.sh

# Attendre que Kafka soit prêt avant de démarrer collect-server.py
CMD /usr/local/bin/wait-for-it.sh kafka-container:9092 --timeout=90 -- python collect-server.py
