// company pemilik area (PMA / RDI), dipetakan di kolom company master finance

export const COMPANY_OPTIONS = [
    { value: 'all', label: 'All' },
    { value: 'PMA', label: 'PMA' },
    { value: 'RDI', label: 'RDI' }
]

// data company untuk dokumen (nama PT & rekening sumber ajuan bayar)
export const COMPANY_INFO = {
    PMA: { code: 'PMA', name: 'PT Pinus Merah Abadi', rekening: '1300015005005' },
    // TODO: rekening sumber RDI belum ada, isi bila sudah dikonfirmasi finance
    RDI: { code: 'RDI', name: 'PT Richeese Distribusi Indonesia', rekening: '-' }
}

export const DEFAULT_COMPANY = 'PMA'

// filter company aktif untuk halaman transaksi, dikirim lewat header X-Company (helpers/http.js)
// dipegang di sini (bukan per action) agar semua request list di halaman ikut terfilter
let companyFilter = 'all'

export const setCompanyFilter = (val) => {
    companyFilter = COMPANY_INFO[val] ? val : 'all'
}

export const getCompanyFilter = () => companyFilter

// company dari data transaksi (relasi depo / finance ke master finance) atau data master finance
export const companyOf = (item) => {
    if (!item) return DEFAULT_COMPANY
    const data = Array.isArray(item) ? item[0] : item
    if (!data) return DEFAULT_COMPANY
    const code = data.company || (data.depo && data.depo.company) || (data.finance && data.finance.company)
    return COMPANY_INFO[code] ? code : DEFAULT_COMPANY
}

export const companyInfo = (item) => COMPANY_INFO[companyOf(item)]

export const companyName = (item) => companyInfo(item).name

// teks "no rekening / NAMA PT" untuk sumber rekening di form ajuan bayar
export const rekeningSumber = (item) => {
    const info = companyInfo(item)
    return `${info.rekening} / ${info.name.toUpperCase()}`
}
