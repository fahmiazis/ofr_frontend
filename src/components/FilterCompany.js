import React, { Component } from 'react'
import { Input } from 'reactstrap'
import { FilterField } from './ui/Page'
import { COMPANY_OPTIONS, getCompanyFilter, setCompanyFilter } from '../helpers/company'

// filter company (All / PMA / RDI) untuk halaman transaksi
// nilai disimpan di helpers/company dan dikirim otomatis lewat header X-Company,
// jadi halaman cukup memuat ulang datanya di onChange.
// selalu kembali ke All saat halaman dibuka / ditinggalkan.
// user area (AOS / cashier) hanya melihat areanya sendiri, jadi filter disembunyikan.
class FilterCompany extends Component {
    constructor(props) {
        super(props)
        setCompanyFilter('all')
        this.state = { value: 'all' }
    }

    componentWillUnmount() {
        setCompanyFilter('all')
    }

    onChange = (e) => {
        const { value } = e.target
        setCompanyFilter(value)
        this.setState({ value })
        if (this.props.onChange) {
            this.props.onChange(getCompanyFilter())
        }
    }

    render() {
        const level = localStorage.getItem('level')
        if (level === '5' || level === '6') {
            return null
        }
        const { label = 'Company', className } = this.props
        return (
            <FilterField label={label} narrow className={className}>
                <Input type="select" value={this.state.value} onChange={this.onChange}>
                    {COMPANY_OPTIONS.map(item => (
                        <option key={item.value} value={item.value}>{item.label}</option>
                    ))}
                </Input>
            </FilterField>
        )
    }
}

export default FilterCompany
