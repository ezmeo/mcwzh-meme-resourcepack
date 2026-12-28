import { readFileSync } from 'fs'
import { resolve } from 'path'

const news = readFileSync(resolve(__dirname, './dynamic/news.json'))
JSON.parse(news)

const alerts = readFileSync(resolve(__dirname, './dynamic/alerts.json'))
JSON.parse(alerts)
