
node {
    stage('Checkout') {
        checkout scm
        echo 'Source code checked out from GitHub'
    }

    stage('Install Dependencies') {
        dir('backend') {
            sh 'npm ci'
        }
    }

    stage('Run Automated Tests') {
        dir('backend') {
            sh 'npm test'
        }
    }

    stage('Build Docker Images') {
        sh 'docker compose -p pharmacy-management-system build'
    }

    stage('Deploy Application') {
        sh 'docker compose -p pharmacy-management-system up -d'
    }

    stage('Verify Deployment') {
        sh 'docker compose -p pharmacy-management-system ps'
    }
}
