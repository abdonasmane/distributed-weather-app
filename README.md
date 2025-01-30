## Lancer l'application localement

1. Assurez-vous que vous disposez bien d'un fichier `.env` à la racine du projet.
2. Placez-vous à la racine du projet.
3. Exécutez :
   ```sh
   docker compose up --build
   ```
   (ou `docker-compose up --build` si vous ne travaillez pas avec Docker Desktop).
4. Attendez la fin du lancement de tous les conteneurs + 2-3 minutes pour que kafka finisse sa configuration .
5. Pour visiter l'application et la naviguer, dirigez-vous vers :
   - **En local** : `http://localhost:80`
   
   
## Lancer l'application sur GCP

Un guide est fourni dans le rapport si vous voulez deployer sur gcp en créant votre propre depot git et en utilisant vos propre identifiants gcp.

Sur notre depot guide, vous pouvez deployer en suivant les étapes suivantes:

1. Déclenchez le pipeline manuellement sur notre depot git (~12min).
2. Accédez à l'application sur http://FRONTEND_PUBLIC_IP:80 (vous trouverez l'adresse IP dans les logs du job deploy)
3. Accédez à Grafana sur http://MONITORING_PUBLIC_IP:80 (vous trouverez l'adresse IP dans les logs du job deploy)
4. Accédez à l'interface Locust sur http://BACKEND_PUBLIC_IP:8089 (vous trouverez l'adresse IP dans les logs du job deploy)


## Accès à l'interface de monitoring (Grafana)

1. Accédez à l'interface Grafana :
   - **En local** : `http://localhost:3002`
   - **En cloud** : `http://monitoring_machine_ip:80`

2. **Connexion à Grafana**
   - **Nom d'utilisateur** : `admin`
   - **Mot de passe** : `admin`
   - Si une demande de changement de mot de passe apparaît, sélectionnez **Skip**.

3. **Accès aux tableaux de bord**
   - Dans le menu de gauche, sélectionnez **Dashboards**.
   - Choisissez un tableau de bord en fonction du service à superviser (Kafka, MonogDB, Cadvisor, ...).

4. **Supervision multi-machines (en cloud)**
   - Si vous êtes en cloud, vous pouvez naviguer entre différentes machines.
   - En haut de l'interface, utilisez le menu déroulant pour sélectionner la machine à superviser.
   - Par exemple, le service **Node Exporter** est disponible sur presque toutes les machines pour visualiser l'utilisation des ressources (RAM, CPU, etc.).

## Test du bon fonctionnement avec Locust

1. **Accès à l'interface web de Locust**
   - **En local** : `http://localhost:8089`
   - **En cloud** : `http://ip-backend:8089`

2. **Configuration du test**
   - Ne modifiez **pas** l'adresse du host.
   - Indiquez uniquement :
     - **Nombre d'utilisateurs à simuler** : `500` (recommandé, mais ne pas abuser des requêtes pour éviter les limites API OpenWeather).
     - **Nombre d’utilisateurs virtuels démarrés par seconde (users started/sec)** : `10`.

3. **Visualisation des métriques dans Grafana**
   - Ouvrez à nouveau l'interface Grafana.
   - Consultez les dashboards pour observer les métriques en temps réel.

