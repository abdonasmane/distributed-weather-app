provider "google" {
  project = "meteo-app-imag"
  region  = "us-central2"
}

# Create a firewall rule to allow SSH and HTTP traffic
resource "google_compute_firewall" "meteo_firewall" {
  name    = "meteo-firewall"
  network = "default"

  allow {
    protocol = "tcp"
    ports    = ["22", "80", "1337"]
  }

  source_ranges = ["0.0.0.0/0"]
}

# Create a Compute Engine instance
resource "google_compute_instance" "meteo_instance" {
  name         = "meteo-instance"
  machine_type = "e2-medium"
  zone         = "us-central1-a"

  boot_disk {
    initialize_params {
      image = "debian-cloud/debian-12"
    }
  }

  metadata = {
    ssh-keys = "debian:${var.gcp_pub_ssh_key}"
  }

  network_interface {
    network = "default"
    access_config {}
  }
}

variable "gcp_pub_ssh_key" {
  type = string
  default = ""
}

# Output the public IP of the instance
output "instance_public_ip" {
  value = google_compute_instance.meteo_instance.network_interface[0].access_config[0].nat_ip
}

