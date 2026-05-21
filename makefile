BOX_SSH_ADDRESS = 176.119.147.121
BOX_SSH_USER = root
BOX_SSH_UPLOAD_ROOT = /root/yadeputy.ru
BOX_VNC_PORT = 6069
BOX_VNC_IP = 141.8.192.83
BOX_VNC_USER = root

THIS_FILE := $(lastword $(MAKEFILE_LIST))

# @$(MAKE) -f $(THIS_FILE)

connect-ssh:
	ssh $(BOX_SSH_USER)@$(BOX_SSH_ADDRESS)

connect-vnc:
	open vnc://$(BOX_VNC_IP):$(BOX_VNC_PORT)

upoad-static:
	scp -r ./public $(BOX_SSH_USER)@$(BOX_SSH_ADDRESS):$(BOX_SSH_UPLOAD_ROOT)

upload-all:
	npm run build && scp -r ./node_modules ./prisma ./.next ./makefile ./package.json ./public ./.private ./env ./next.config.mjs $(BOX_SSH_USER)@$(BOX_SSH_ADDRESS):$(BOX_SSH_UPLOAD_ROOT)

upload-current-build:
	scp -r ./prisma ./.next ./makefile ./package.json ./.private  ./next.config.mjs $(BOX_SSH_USER)@$(BOX_SSH_ADDRESS):$(BOX_SSH_UPLOAD_ROOT)

upload-modules:
	scp -r ./node_modules $(BOX_SSH_USER)@$(BOX_SSH_ADDRESS):$(BOX_SSH_UPLOAD_ROOT)

run:
	npm run start -- -p 8000
