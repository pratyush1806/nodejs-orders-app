pipeline {
	agent any

	tools {
		nodejs 'nodejs-v26'
	}

	environment {
		DOCKER_REGISTRY = "docker.io"
		DOCKER_REPO = "prat1980/nodejs-orders-app"
		IMAGE_TAG = "${BUILD_NUMBER}"
		IMAGE_NAME = "${DOCKER_REGISTRY}/${DOCKER_REPO}:${IMAGE_TAG}"
	}

	stages {
		stage('Install') {
			steps {
				sh '''
					node --version
					npm --version
					git --version

					npm install
				'''
			}
		}

		stage('Lint') {
			steps {
				catchError(buildResult: 'SUCCESS', stageResult: 'FAILURE') {
					sh 'npm run lint'
				}
			}
		}

		stage('Test') {
			steps {
				sh 'npm test'
			}
		}

		stage('NPM Security Audit') {
			steps {
				sh '''
					npm audit --audit-level=high
				'''
			}
		}

		stage('Containerize') {
			steps {
				sh '''
					echo "Building Docker image..."
				'''
			}
		}

		stage('Docker Push') {
			steps {
				sh '''
					echo "Docker push"
				'''
			}
		}
	}
}
