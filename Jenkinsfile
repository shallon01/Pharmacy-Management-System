pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Source code checked out from GitHub'
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('backend') {
                    sh 'npm ci'
                }
            }
        }

        stage('Run Automated Tests') {
            steps {
                dir('backend') {
                    sh 'npm test'
                }
            }
        }

        stage('Build Docker Images') {
            steps {
                sh 'docker compose -p pharmacy-management-system build'
            }
        }

        stage('Deploy Application') {
            steps {
                sh 'docker compose -p pharmacy-management-system up -d'
            }
        }

        stage('Verify Deployment') {
            steps {
                sh 'docker compose -p pharmacy-management-system ps'
            }
        }
    }
}pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Source code checked out from GitHub'
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('backend') {
                    sh 'npm ci'
                }
            }
        }

        stage('Run Automated Tests') {
            steps {
                dir('backend') {
                    sh 'npm test'
                }
            }
        }

        stage('Build Docker Images') {
            steps {
                sh 'docker compose -p pharmacy-management-system build'
            }
        }

        stage('Deploy Application') {
            steps {
                sh 'docker compose -p pharmacy-management-system up -d'
            }
        }

        stage('Verify Deployment') {
            steps {
                sh 'docker compose -p pharmacy-management-system ps'
            }
        }
    }
}