import { Request, Response } from 'express'
import { employees } from '../models/employee'
import type { Employee } from '../types/employeeTypes'


function getQueryParam(q: unknown): string {
  if (!q) return ''
  if (typeof q === 'string') return q
  if (Array.isArray(q)) return q[0] as string
  return ''
}

export const getEmployees = (req: Request, res: Response) => {
    let result: Employee[] = employees

    const search = getQueryParam(req.query.search)
    const department = getQueryParam(req.query.department)
    const pageNumber = parseInt(getQueryParam(req.query.page) || '1', 10)
    const pageSize = parseInt(getQueryParam(req.query.per_page) || '10', 10)

    if (search) {
        const lowerSearch = search.toLowerCase()
        result = result.filter(emp =>
            emp.name.toLowerCase().includes(lowerSearch) ||
            emp.email.toLowerCase().includes(lowerSearch) ||
            emp.department.toLowerCase().includes(lowerSearch) ||
            emp.position.toLowerCase().includes(lowerSearch) ||
            emp.status.toLowerCase().includes(lowerSearch)
        )
    }

    if (department) {
        result = result.filter(emp =>
        emp.department.toLowerCase() === department.toLowerCase()
        )
    }

    const start = (pageNumber - 1) * pageSize
    const end = start + pageSize
    const paginated = result.slice(start, end)

    const total = result.length
    const totalPages = Math.ceil(total / pageSize)
    const from = total === 0 ? 0 : start + 1
    const to = Math.min(end, total)

    return res.json({
        data: paginated,
        meta: {
        total,
        from,
        to,
        current_page: pageNumber,
        per_page: pageSize,
        total_pages: totalPages
        }
    })
}

export const getEmployeeById = (req: Request, res: Response): Response => {
  const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id

  if (!idParam) return res.status(400).json({ message: 'ID is required' })

  const id = parseInt(idParam, 10)
  if (isNaN(id)) return res.status(400).json({ message: 'ID must be a number' })

  const employee = employees.find(emp => emp.id === id)
  if (!employee) return res.status(404).json({ message: 'Employee not found' })

  return res.json(employee)
}