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
	}

	stages {
		stage('NPM Install') {
			steps {
				script {
					env.IMAGE_TAG = sh(
						script: "node -p \"require('./package.json').version\"",
						returnStdout: true
					).trim()

					env.IMAGE_NAME = "${DOCKER_REPO}:${IMAGE_TAG}"

					echo "Image Name: ${env.IMAGE_NAME}"
				}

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

		stage('Unit Tests') {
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
					--label app=${APP_NAME} \
					-t ${IMAGE_NAME} .
				'''
			}
		}

		stage('Docker Push') {
			when {
				branch 'main'
			}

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
