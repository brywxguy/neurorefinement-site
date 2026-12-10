import { readFile } from 'fs/promises'
import { join } from 'path'
import { ImageResponse } from 'next/og'
import { fullMarkSvg, svgDataUri, CREAM } from '@/lib/brand-mark'
import { siteConfig } from '@/lib/config'

export const alt = `${siteConfig.name} — ${siteConfig.tagline} Movement lessons with Bryan Thunstrom in Carlsbad, CA`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  const headshot = await readFile(join(process.cwd(), 'public/images/bryan-headshot.jpg'))
  const headshotSrc = `data:image/jpeg;base64,${headshot.toString('base64')}`

  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: CREAM }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 64px', width: 760 }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 36 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={svgDataUri(fullMarkSvg())} width={72} height={72} alt="" />
            <span style={{ marginLeft: 20, fontSize: 40, color: '#2A4E5E', fontWeight: 700 }}>{siteConfig.name}</span>
          </div>
          <div style={{ display: 'flex', fontSize: 64, lineHeight: 1.1, color: '#142832', fontWeight: 700, marginBottom: 28 }}>
            {siteConfig.tagline}
          </div>
          <div style={{ display: 'flex', fontSize: 30, lineHeight: 1.35, color: '#234250' }}>
            Gentle movement lessons based on the work of Moshe Feldenkrais and the Anat Baniel Method NeuroMovement.
          </div>
          <div style={{ display: 'flex', fontSize: 26, color: '#567A65', marginTop: 28 }}>
            Carlsbad, CA · San Diego North County
          </div>
        </div>
        <div style={{ display: 'flex', width: 440, height: '100%' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={headshotSrc} width={440} height={630} alt="" style={{ objectFit: 'cover' }} />
        </div>
      </div>
    ),
    size
  )
}
