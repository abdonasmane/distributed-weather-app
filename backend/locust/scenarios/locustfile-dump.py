from locust import HttpUser, task, between
from faker import Faker

fake = Faker()


class MyUser(HttpUser):
    wait_time = between(1, 5)

    @task
    def create_new_user(self):
        payload = {
            "name": fake.name(),
            "email": fake.email(),
            "password": fake.password()
        }
        headers = {"Content-Type": "application/json"}
        self.client.post("/api/users", json=payload, headers=headers)