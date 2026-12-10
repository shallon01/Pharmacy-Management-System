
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
                    bat 'npm.cmd ci'
                }
            }
        }

        stage('Run Automated Tests') {
            steps {
                dir('backend') {
                    bat 'npm.cmd test'
                }
            }
        }
    }
}
