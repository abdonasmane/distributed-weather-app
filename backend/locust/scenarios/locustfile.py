from locust import HttpUser, TaskSet, task, between
from faker import Faker
import random
import json

# Initialisation de Faker pour générer des données aléatoires
fake = Faker()

# Comportement de l'utilisateur simulé
class UserBehavior(TaskSet):
    def on_start(self):
        """
        Cette méthode est appelée quand un utilisateur Locust commence.
        L'utilisateur s'enregistre et se connecte ici pour simuler des actions authentifiées.
        """
        self.username = fake.user_name()  # Générer un nom d'utilisateur aléatoire
        self.password = fake.password()  # Générer un mot de passe aléatoire

        # Enregistrement de l'utilisateur
        self.register()

        # Connexion de l'utilisateur et stockage du token JWT
        self.token = self.login()

    def register(self):
        """
        Enregistre un nouvel utilisateur via la route POST /register.
        """
        response = self.client.post(
            "/register",  # L'endpoint pour l'enregistrement
            json={"username": self.username, "password": self.password},
        )
        if response.status_code == 201:
            print(f"Utilisateur {self.username} enregistré avec succès.")
        else:
            print(f"Échec de l'enregistrement de l'utilisateur {self.username}: {response.text}")

    def login(self):
        """
        Connecte l'utilisateur via la route POST /login et récupère le token JWT.
        """
        response = self.client.post(
            "/login",  # L'endpoint pour la connexion
            json={"username": self.username, "password": self.password},
        )
        if response.status_code == 200:
            print(f"Utilisateur {self.username} connecté avec succès.")
            return response.json()["token"]  # Retourne le token JWT
        else:
            print(f"Échec de la connexion de l'utilisateur {self.username}: {response.text}")
            return None

    @task(3)
    def get_welcome_message(self):
        """
        Tester l'endpoint GET / (la page d'accueil).
        """
        self.client.get("/")

    @task(5)
    def add_favorite_city(self):
        """
        Ajoute une ville favorite via la route POST /favorites.
        """
        if not self.token:
            return

        # Générer une ville aléatoire avec Faker
        city = fake.city()
        headers = {"Authorization": f"Bearer {self.token}"}  # Ajouter le token JWT dans les en-têtes
        response = self.client.post(
            "/favorites",  # L'endpoint pour ajouter une ville favorite
            json={"city_name": city},  # Corps de la requête avec le nom de la ville
            headers=headers,
        )
        if response.status_code == 200:
            print(f"Ville {city} ajoutée aux favoris.")
        else:
            print(f"Échec de l'ajout de la ville {city} aux favoris: {response.text}")

    @task(2)
    def get_favorite_cities(self):
        """
        Récupère la liste des villes favorites via la route GET /favorites.
        """
        if not self.token:
            return

        headers = {"Authorization": f"Bearer {self.token}"}  # Ajouter le token JWT dans les en-têtes
        response = self.client.get("/favorites", headers=headers)
        if response.status_code == 200:
            print("Villes favorites récupérées:", response.json())
        else:
            print("Échec de la récupération des villes favorites:", response.text)

    @task(1)
    def delete_favorite_city(self):
        """
        Supprime une ville favorite via la route DELETE /favorites.
        Choisit une ville aléatoire parmi les favoris.
        """
        if not self.token:
            return

        headers = {"Authorization": f"Bearer {self.token}"}  # Ajouter le token JWT dans les en-têtes
        response = self.client.get("/favorites", headers=headers)
        if response.status_code == 200:
            favorites = response.json().get("favorites", [])
            if favorites:
                # Choisir une ville aléatoire parmi les favoris
                city_to_delete = random.choice(favorites)["city_name"]
                response = self.client.delete(
                    "/favorites",  # L'endpoint pour supprimer une ville favorite
                    json={"city_name": city_to_delete},  # Corps de la requête avec le nom de la ville à supprimer
                    headers=headers,
                )
                if response.status_code == 200:
                    print(f"Ville {city_to_delete} supprimée des favoris.")
                else:
                    print(f"Échec de la suppression de la ville {city_to_delete}: {response.text}")
        else:
            print("Échec de la récupération des villes favorites pour suppression.")

    @task(4)
    def get_weather(self):
        """
        Demande des données météo pour une ville via la route POST /weather.
        """
        city = fake.city()  # Générer une ville aléatoire
        response = self.client.post("/weather", json={"city": city})  # Appeler l'API pour la météo
        if response.status_code == 200:
            print(f"Données météo pour {city}:", response.json())
        else:
            print(f"Échec de la récupération des données météo pour {city}: {response.text}")

# Configuration de l'utilisateur simulé (ce qui est exécuté par Locust)
class WebsiteUser(HttpUser):
    tasks = [UserBehavior]  # Liste des tâches à exécuter pour chaque utilisateur simulé
    wait_time = between(1, 5)  # Temps d'attente entre chaque tâche (entre 1 et 5 secondes)