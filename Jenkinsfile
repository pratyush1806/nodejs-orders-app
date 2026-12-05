pipeline {
	agent any

	tools {
		nodejs 'nodejs-v26'
	}

	environment {
		APP_NAME = 'nodejs-orders-app'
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
					docker --version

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
					docker build \
					--label "app=${APP_NAME}" \
					-t ${IMAGE_NAME} \
					-t ${DOCKER_REGISTRY}/${DOCKER_REPO}:latest .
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

	post {
		cleanup {
			sh '''
				docker image rm ${IMAGE_NAME} || true
			'''
		}
	}
}
