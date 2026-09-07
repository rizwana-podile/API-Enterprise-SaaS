# Makefile for NexusAPI Marketplace SaaS
.PHONY: all install build test start dev seed clean

all: install build test

install:
	npm run install:all

build:
	npm run build

test:
	npm test

seed:
	npm run seed

dev:
	npm run dev

start:
	npm run start:backend

clean:
	rm -rf node_modules backend/node_modules frontend/node_modules frontend/dist