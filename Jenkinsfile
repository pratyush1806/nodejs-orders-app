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
		//IMAGE_TAG = "${BUILD_NUMBER}"
		//IMAGE_NAME = "${DOCKER_REGISTRY}/${DOCKER_REPO}:${IMAGE_TAG}"

		//IMAGE_TAG = sh(script: "node -p \"require('./package.json').version\"", returnStdout: true).trim()
	}

	stages {
		stage('Checkout') {
			steps {
				checkout scm

				script {
					env.GIT_COMMIT_SHORT = sh(
						script: 'git rev-parse --short HEAD',
						returnStdout: true
					).trim()

					echo "Commit Hash: ${env.GIT_COMMIT_SHORT}"

					env.IMAGE_TAG = "${BUILD_NUMBER}-${env.GIT_COMMIT_SHORT}"

					env.IMAGE_NAME = "${DOCKER_REGISTRY}/${DOCKER_REPO}:${IMAGE_TAG}"

					echo "Image Name: ${env.IMAGE_NAME}"
				}
			}
		}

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
