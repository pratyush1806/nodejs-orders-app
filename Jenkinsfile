pipeline {
	agent any

	tools {
		nodejs 'nodejs-v26'
	}

	environment {
		APP_NAME = "nodejs-orders-app"

		// Docker registry
		DOCKER_REGISTRY = "docker.io"
		DOCKER_REPO = "prat1980/nodejs-orders-app"

		//IMAGE_TAG = sh(script: "node -p \"require('./package.json').version\"", returnStdout: true).trim()
		IMAGE_TAG = "1.0.0"
		IMAGE_NAME = "${DOCKER_REPO}/${APP_NAME}:${IMAGE_TAG}"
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
					echo "docker build \
					--label app=${APP_NAME} \
					-t ${IMAGE_NAME} ."
				'''
			}
		}

		stage('Docker Push') {
			steps {
				sh '''
					echo "Docker push ${IMAGE_NAME}"
				'''
			}
		}

		stage('Trigger ArgoCD GitOps') {
			steps {
				sh '''
					echo "Trigger ArgoCD GitOps"
				'''
			}
		}
	}

	post {
		cleanup {
			sh '''
				echo "docker image rm ${IMAGE_NAME} || true"
			'''
		}
	}
}
