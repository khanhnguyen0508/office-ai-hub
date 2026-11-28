import { UseCase } from '@/types';

export const USE_CASES: UseCase[] = [
  {
    id: 'uc-1',
    slug: 'viet-ham-excel-tra-cuu-da-dieu-kien',
    title: 'Tạo Hàm Excel / Google Sheets Tra Cứu Đa Điều Kiện & Bắt Lỗi Tự Động',
    categoryId: 'cat-1',
    categorySlug: 'ke-toan-tai-chinh',
    summary: 'Biến yêu cầu tra cứu số liệu phức tạp giữa nhiều cột dữ liệu thành công thức Excel (XLOOKUP / INDEX-MATCH / FILTER) chính xác 100% kèm bẫy lỗi.',
    targetTool: 'ChatGPT',
    difficulty: 'Cơ bản',
    estimatedTime: '3 phút',
    tags: ['Excel', 'Google Sheets', 'XLOOKUP', 'Hàm tính', 'Dọn dẹp số liệu'],
    benefits: [
      'Không cần nhớ cú pháp lằng nhằng của INDEX, MATCH hay SUMIFS',
      'Tự động bổ sung hàm IFERROR để bảng tính không bị hiện #N/A xấu xí',
      'Có lời giải thích từng thành phần trong công thức để bạn hiểu bản chất'
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Xác định cấu trúc bảng tính của bạn',
        description: 'Xem các cột chứa dữ liệu đầu vào (ví dụ: Cột A là Mã nhân viên, Cột B là Tháng, Cột C là Doanh số).',
        details: [
          'Ghi nhớ tên Sheet (nếu tra cứu chéo sheet).',
          'Xác định rõ bạn muốn lấy giá trị ở cột nào ra.'
        ],
        proTip: 'Đừng copy cả file Excel, chỉ cần chụp hoặc mô tả tên 2-3 cột là AI hiểu ngay.'
      },
      {
        stepNumber: 2,
        title: 'Điền form tùy biến bên dưới và Copy Prompt',
        description: 'Tùy biến phiên bản Excel (365/2021 hay 2016 cũ) để AI chọn hàm phù hợp (XLOOKUP hay INDEX-MATCH).',
        proTip: 'Nếu dùng Excel 2016 trở xuống, hãy chọn phiên bản cũ để tránh lỗi không hỗ trợ XLOOKUP.'
      },
      {
        stepNumber: 3,
        title: 'Dán vào AI và copy công thức vào Excel',
        description: 'Dán công thức vào ô tính cần hiển thị kết quả và nhấn Enter.',
        proTip: 'Nếu công thức trả về kết quả rỗng, kiểm tra xem định dạng Mã (Text hay Số) giữa 2 bảng có khớp nhau không.'
      }
    ],
    promptTemplate: {
      templateText: `Bạn là một chuyên gia Excel & Google Sheets cao cấp. Tôi đang cần tạo một công thức để giải quyết bài toán sau:

- Phần mềm tôi đang dùng: {software} (phiên bản: {version})
- Vấn đề cần tính/tra cứu: Tôi cần tìm giá trị tại cột "{result_column}" dựa trên điều kiện: {conditions}
- Vị trí bảng dữ liệu nguồn: Từ ô {data_range}
- Nếu không tìm thấy kết quả hoặc bị lỗi: {error_handling}

Yêu cầu định dạng phản hồi:
1. Đưa ra chính xác công thức hoàn chỉnh (đặt trong ô code block để tôi tiện copy 1-click).
2. Giải thích ngắn gọn từng đối số trong công thức bằng tiếng Việt dễ hiểu.
3. Hướng dẫn cách kéo công thức xuống các dòng dưới mà không bị nhảy vùng dữ liệu (cố định dấu $).`,
      variables: [
        {
          id: 'software',
          label: 'Phần mềm sử dụng',
          type: 'select',
          defaultValue: 'Microsoft Excel',
          options: [
            { label: 'Microsoft Excel', value: 'Microsoft Excel' },
            { label: 'Google Sheets', value: 'Google Sheets' }
          ]
        },
        {
          id: 'version',
          label: 'Phiên bản ứng dụng',
          type: 'select',
          defaultValue: 'Excel 365 / 2021 (Hỗ trợ XLOOKUP/FILTER)',
          options: [
            { label: 'Excel 365 / 2021 (Hỗ trợ XLOOKUP/FILTER)', value: 'Excel 365 / 2021' },
            { label: 'Excel 2016 / 2019 (Dùng INDEX/MATCH/SUMIFS)', value: 'Excel 2016/2019' },
            { label: 'Google Sheets (Mới nhất)', value: 'Google Sheets Cloud' }
          ]
        },
        {
          id: 'result_column',
          label: 'Tên cột muốn lấy kết quả',
          type: 'text',
          defaultValue: 'Cột D (Đơn giá thực tế)',
          placeholder: 'Ví dụ: Cột D (Đơn giá) hoặc Cột Lương'
        },
        {
          id: 'conditions',
          label: 'Các điều kiện tra cứu',
          type: 'textarea',
          defaultValue: 'Mã sản phẩm ở Cột A khớp với ô F2 VÀ Tháng ở Cột B khớp với ô G2',
          placeholder: 'Mô tả điều kiện cần thỏa mãn...'
        },
        {
          id: 'data_range',
          label: 'Vùng bảng dữ liệu nguồn',
          type: 'text',
          defaultValue: 'Sheet1!A2:E500',
          placeholder: 'Ví dụ: A2:E200 hoặc Sheet2!A:F'
        },
        {
          id: 'error_handling',
          label: 'Cách xử lý khi không thấy',
          type: 'select',
          defaultValue: 'Trả về chữ "Không tìm thấy" thay vì lỗi #N/A',
          options: [
            { label: 'Trả về chữ "Không tìm thấy"', value: 'Trả về chữ "Không tìm thấy" thay vì lỗi #N/A' },
            { label: 'Trả về số 0', value: 'Trả về số 0' },
            { label: 'Để ô trống ""', value: 'Để ô trống ""' }
          ]
        }
      ],
      sampleOutput: `=IFERROR(XLOOKUP(1, (Sheet1!$A$2:$A$500=F2)*(Sheet1!$B$2:$B$500=G2), Sheet1!$D$2:$D$500), "Không tìm thấy")`
    },
    beforeAfter: {
      context: 'Tra cứu giá bán theo Mã hàng & Khu vực',
      before: 'Phải ngồi lọc filter thủ công bằng tay từng dòng mất 45 phút, rất dễ nhìn nhầm dòng của mã khác.',
      after: '1 công thức XLOOKUP tự động trả về giá chuẩn xác trong 0.1 giây, kéo xuống 1,000 dòng trong tích tắc.'
    },
    commonMistakes: [
      'Quên khóa vùng dữ liệu bằng phím F4 (dấu $) khiến khi kéo xuống công thức bị lệch hàng.',
      'Định dạng số bị lưu dưới dạng text (có dấu nháy đơn đầu dòng).'
    ],
    copyCount: 1420,
    likesCount: 528,
    isFeatured: true
  },
  {
    id: 'uc-2',
    slug: 'soan-email-nhac-cong-no-doi-tac-kheo-leo',
    title: 'Soạn Thư Nhắc Công Nợ Khách Hàng: Lịch Sự Nhưng Đanh Thép, Giữ Mối Quan Hệ',
    categoryId: 'cat-4',
    categorySlug: 'kinh-doanh-ban-hang',
    summary: 'Kịch bản email nhắc thanh toán theo từng cấp độ (quá hạn 5 ngày, 15 ngày, 30 ngày) chuẩn phong thái doanh nghiệp, vừa thu hồi được tiền vừa không làm mất lòng khách.',
    targetTool: 'Claude',
    difficulty: 'Cơ bản',
    estimatedTime: '2 phút',
    tags: ['Email', 'Công nợ', 'Đàm phán', 'Kế toán', 'Sales'],
    benefits: [
      'Tránh cảm giác đòi nợ gay gắt làm rạn nứt quan hệ hợp tác',
      'Đầy đủ thông tin số hóa đơn, số tiền, ngày đến hạn và số tài khoản',
      'Có sẵn đề xuất phương án chia nhỏ thanh toán nếu đối tác gặp khó khăn dòng tiền'
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Thu thập thông tin hóa đơn',
        description: 'Chuẩn bị số hợp đồng/hóa đơn, ngày đến hạn ban đầu và số tiền chính xác.',
        proTip: 'Nên đính kèm lại bản scan hóa đơn hoặc biên bản nghiệm thu khi gửi email.'
      },
      {
        stepNumber: 2,
        title: 'Chọn cấp độ nhắc nhở phù hợp',
        description: 'Tùy mức độ quá hạn (nhẹ nhàng nhắc nhở hay cảnh báo dừng cung cấp dịch vụ).',
        proTip: 'Nếu mới quá hạn dưới 7 ngày, hãy bắt đầu bằng giả định "có thể kế toán bên anh/chị bận nên sót mail".'
      },
      {
        stepNumber: 3,
        title: 'Tùy biến và gửi đi',
        description: 'Điền thông tin vào form bên dưới, sao chép bản email và gửi từ hộp thư công ty.',
        proTip: 'Tiêu đề email nên có tiền tố [Nhắc nhở] hoặc [Khẩn] kèm số hóa đơn.'
      }
    ],
    promptTemplate: {
      templateText: `Bạn là Giám đốc Tài chính & Quan hệ khách hàng B2B chuyên nghiệp. Hãy soạn giúp tôi một bức email nhắc thanh toán công nợ:

- Tên công ty/Đối tác nhận email: {client_name}
- Người nhận trực tiếp: {contact_person} ({position})
- Số hóa đơn / Hợp đồng: {invoice_ref}
- Số tiền quá hạn: {amount}
- Thời gian quá hạn: {overdue_days}
- Cấp độ giọng điệu: {tone_level}
- Thông tin thanh toán: {payment_info}
- Biện pháp tiếp theo nếu không nhận được phản hồi: {next_action}

Yêu cầu:
- Viết 02 phương án tiêu đề email (Subject Line) rõ ràng, chuyên nghiệp, tỷ lệ mở cao.
- Nội dung thư mạch lạc, nêu bật sự tôn trọng quan hệ đối tác nhưng kiên quyết về kỳ hạn dòng tiền.
- Bố cục gồm 3 đoạn rõ ràng: (1) Nhắc thông tin, (2) Đề xuất hạn chót thanh toán, (3) Lời kết hỗ trợ.`,
      variables: [
        {
          id: 'client_name',
          label: 'Tên đối tác / Công ty khách hàng',
          type: 'text',
          defaultValue: 'Công ty Cổ phần Công nghệ An Phú',
          placeholder: 'Ví dụ: Công ty TNHH XYZ'
        },
        {
          id: 'contact_person',
          label: 'Tên người nhận & Chức danh',
          type: 'text',
          defaultValue: 'Anh Minh - Trưởng phòng Kế toán',
          placeholder: 'Ví dụ: Chị Lan - Kế toán trưởng'
        },
        {
          id: 'invoice_ref',
          label: 'Số hóa đơn / Hợp đồng',
          type: 'text',
          defaultValue: 'HĐ số 24/2026/HĐKT - Hóa đơn VAT số 000189',
          placeholder: 'Số hóa đơn hoặc mã hợp đồng'
        },
        {
          id: 'amount',
          label: 'Số tiền cần thanh toán',
          type: 'text',
          defaultValue: '48.500.000 VNĐ (Bốn mươi tám triệu năm trăm nghìn đồng)',
          placeholder: 'Số tiền bằng số và chữ'
        },
        {
          id: 'overdue_days',
          label: 'Tình trạng quá hạn',
          type: 'select',
          defaultValue: 'Quá hạn 15 ngày (Đã nhắc lần 2)',
          options: [
            { label: 'Sắp đến hạn (Nhắc trước 3 ngày)', value: 'Sắp đến hạn trong 3 ngày tới' },
            { label: 'Quá hạn nhẹ (3 - 7 ngày - Lần 1)', value: 'Quá hạn 5 ngày (Nhắc nhở nhẹ nhàng lần đầu)' },
            { label: 'Quá hạn vừa (15 ngày - Lần 2)', value: 'Quá hạn 15 ngày (Đã nhắc lần 2)' },
            { label: 'Quá hạn nghiêm trọng (Trên 30 ngày - Lần cuối)', value: 'Quá hạn 35 ngày (Thông báo tạm ngừng dịch vụ)' }
          ]
        },
        {
          id: 'tone_level',
          label: 'Giọng điệu mong muốn',
          type: 'select',
          defaultValue: 'Lịch sự, tôn trọng nhưng rõ ràng và kiên quyết',
          options: [
            { label: 'Thân thiện, nhắc nhở tế nhị', value: 'Thân thiện, lịch thiệp, ngầm hiểu có thể do sót mail' },
            { label: 'Chuyên nghiệp, kiên quyết', value: 'Lịch sự, tôn trọng nhưng rõ ràng và kiên quyết' },
            { label: 'Nghiêm túc, cảnh báo pháp lý/hợp đồng', value: 'Nghiêm túc, trích dẫn điều khoản phạt vi phạm theo hợp đồng' }
          ]
        },
        {
          id: 'payment_info',
          label: 'Số tài khoản nhận tiền',
          type: 'text',
          defaultValue: 'STK: 19038291039 tại Techcombank - CTCP Giải Pháp Việt',
          placeholder: 'Thông tin STK, ngân hàng, chủ TK'
        },
        {
          id: 'next_action',
          label: 'Hạn chót & Hành động tiếp theo',
          type: 'text',
          defaultValue: 'Hạn chót 17h00 ngày thứ Sáu tuần này trước khi hệ thống tạm ngừng kích hoạt tài khoản',
          placeholder: 'Hạn chót thanh toán'
        }
      ],
      sampleOutput: `Tiêu đề: [Nhắc nhở thanh toán] Hóa đơn số 000189 - Hợp đồng 24/2026/HĐKT - Đối tác An Phú...`
    },
    beforeAfter: {
      context: 'Đòi nợ đối tác quá hạn 15 ngày',
      before: '"Anh ơi tiền bên em sao mãi chưa chuyển thế ạ? Sếp em giục quá trời rồi anh chuyển gấp đi!" -> Khách khó chịu, xem nhẹ, tiếp tục ngâm tiền.',
      after: 'Bức email trang trọng, dẫn chiếu đúng điều khoản hợp đồng kèm hạn chót 17h thứ Sáu -> Kế toán trưởng đối tác duyệt lệnh chuyển ngay trong ngày.'
    },
    commonMistakes: [
      'Dùng từ ngữ trách móc cá nhân thay vì tập trung vào quy trình thủ tục kế toán.',
      'Quên gửi kèm thông tin tài khoản và chứng từ làm khách phải email qua lại hỏi lại số tài khoản.'
    ],
    copyCount: 980,
    likesCount: 412,
    isFeatured: true
  },
  {
    id: 'uc-3',
    slug: 'bien-bien-ban-hop-thanh-action-plan',
    title: 'Biến Biên Bản Họp / Ghi Chú Rối Rắm Thành Bảng Action Plan Chi Tiết',
    categoryId: 'cat-5',
    categorySlug: 'hanh-chinh-van-phong',
    summary: 'Chuyển hóa đoạn ghi chú họp lộn xộn hoặc bản ghi âm thành bảng phân công nhiệm vụ: Ai làm gì (PIC), Kết quả đầu ra (Deliverable) và Deadline chính xác.',
    targetTool: 'Gemini',
    difficulty: 'Cơ bản',
    estimatedTime: '2 phút',
    tags: ['Biên bản họp', 'Meeting Notes', 'Action Plan', 'Quản trị', 'Tự động hóa'],
    benefits: [
      'Không ai trong team có thể đổ lỗi "tôi không nhớ buổi họp thống nhất thế nào"',
      'Chỉ mất 60 giây để gửi email recap cuộc họp cho toàn công ty và ban giám đốc',
      'Phát hiện ngay những đầu việc quan trọng bị bỏ quên người phụ trách'
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Thu thập ghi chú thô',
        description: 'Paste toàn bộ đoạn text bạn vừa gõ vội trong buổi họp (không cần sắp xếp đẹp).',
        proTip: 'Càng ghi rõ tên người nói và các con số, bảng Action Plan càng chuẩn xác.'
      },
      {
        stepNumber: 2,
        title: 'Chọn định dạng xuất ra',
        description: 'Tùy chọn hiển thị dạng bảng Markdown (tiện copy vào Notion/Excel) hoặc Email tóm tắt.',
        proTip: 'Định dạng Bảng Markdown có thể dán trực tiếp vào Google Sheets / Excel cực đẹp.'
      },
      {
        stepNumber: 3,
        title: 'Kiểm tra và gửi cho team',
        description: 'Rà soát lại deadline và gửi cho các bên liên quan ngay sau buổi họp.',
        proTip: 'Gửi trong vòng 2 tiếng sau cuộc họp sẽ tạo ấn tượng chuyên nghiệp vượt bậc.'
      }
    ],
    promptTemplate: {
      templateText: `Bạn là Thư ký điều hành chuyên nghiệp của Ban Tổng Giám đốc. Dưới đây là nội dung ghi chú thô của cuộc họp vừa diễn ra:

--- BẮT ĐẦU NỘI DUNG GHI CHÚ HỌP ---
{meeting_raw_notes}
--- KẾT THÚC NỘI DUNG GHI CHÚ HỌP ---

Thông tin cuộc họp:
- Tên cuộc họp: {meeting_title}
- Ngày họp: {meeting_date}
- Thành phần tham dự: {attendees}

Nhiệm vụ của bạn:
1. Tóm tắt 3-5 quyết định then chốt (Key Decisions) đã được chốt trong cuộc họp (dưới dạng gạch đầu dòng ngắn gọn).
2. Lập BẢNG KẾ HOẠCH HÀNH ĐỘNG (ACTION PLAN) dưới dạng Markdown Table với các cột:
   | STT | Đầu việc cụ thể (Task) | Người phụ trách (PIC) | Người phối hợp | Thời hạn hoàn thành (Deadline) | Tiêu chí nghiệm thu (Deliverable) | Mức độ ưu tiên (P1/P2/P3) |
3. Liệt kê các vấn đề còn bỏ ngỏ / chưa thống nhất cần xin ý kiến thêm.
4. Viết sẵn lời mở đầu và lời kết để tôi có thể copy nguyên văn gửi email cho cả nhóm.`,
      variables: [
        {
          id: 'meeting_title',
          label: 'Chủ đề / Tên cuộc họp',
          type: 'text',
          defaultValue: 'Họp triển khai kế hoạch kinh doanh & Marketing Quý 2/2026',
          placeholder: 'Ví dụ: Họp Sprint Review hoặc Họp Ban Điều Hành'
        },
        {
          id: 'meeting_date',
          label: 'Ngày diễn ra cuộc họp',
          type: 'text',
          defaultValue: 'Sáng thứ Hai, 28/11/2026',
          placeholder: 'Ví dụ: 28/11/2026'
        },
        {
          id: 'attendees',
          label: 'Thành phần tham gia',
          type: 'text',
          defaultValue: 'Anh Tuấn (CEO), Chị Linh (Marketing Lead), Anh Hoàng (Tech Lead), Em Nga (Thư ký)',
          placeholder: 'Danh sách người tham dự'
        },
        {
          id: 'meeting_raw_notes',
          label: 'Nội dung ghi chú thô buổi họp',
          type: 'textarea',
          defaultValue: `Anh Tuấn chốt ngân sách Q2 là 300 triệu, tập trung kênh TikTok và Workshop offline.
Chị Linh bảo tuần sau cần có kịch bản 10 video ngắn, phân công bạn My viết kịch bản trước thứ 5.
Anh Hoàng nói tính năng thanh toán online bị trễ do bên cổng thanh toán chưa cấp API, hẹn thứ 6 báo cáo lại.
Cần chốt địa điểm thuê phòng họp cho buổi ra mắt sản phẩm trước ngày 15 tới, giao Nga tìm 3 bên báo giá.`,
          placeholder: 'Dán toàn bộ ghi chú bạn gõ trong cuộc họp vào đây...'
        }
      ],
      sampleOutput: `### QUYẾT ĐỊNH THEN CHỐT:
1. Ngân sách tiếp thị Quý 2 được phê duyệt ở mức 300 triệu VNĐ...`
    },
    beforeAfter: {
      context: 'Tổng kết cuộc họp phân bổ ngân sách',
      before: 'Một trang giấy gạch xóa lung tung hoặc tin nhắn Zalo dài 50 dòng, hôm sau hỏi ai cũng bảo không nhớ.',
      after: 'Bảng Action Plan chuẩn chỉ phân định rõ người chịu trách nhiệm P1/P2/P3, deadline chính xác từng ngày.'
    },
    commonMistakes: [
      'Ghi đầu việc chung chung như "nghiên cứu thị trường" mà không ghi kết quả nghiệm thu cụ thể là tài liệu gì.',
      'Ghi người phụ trách là "Team Marketing" thay vì tên cá nhân cụ thể.'
    ],
    copyCount: 1850,
    likesCount: 689,
    isFeatured: true
  },
  {
    id: 'uc-4',
    slug: 'tao-dan-y-slide-thuyet-trinh-10-trang',
    title: 'Xây Dựng Khung Dàn Bài 10 Slide Thuyết Trình Ban Giám Đốc Thuyết Phục',
    categoryId: 'cat-5',
    categorySlug: 'hanh-chinh-van-phong',
    summary: 'Chuyển đổi ý tưởng dự án hoặc báo cáo kết quả thành cấu trúc thuyết trình chuẩn McKinsey (Bối cảnh -> Vấn đề -> Giải pháp -> Kế hoạch -> Ngân sách).',
    targetTool: 'ChatGPT',
    difficulty: 'Trung cấp',
    estimatedTime: '4 phút',
    tags: ['PowerPoint', 'Thuyết trình', 'Slide Deck', 'Pitching', 'Báo cáo'],
    benefits: [
      'Cấu trúc mạch lạc theo kim tự tháp Minto (Minto Pyramid Principle)',
      'Gợi ý sẵn nội dung tiêu đề, luận điểm chính và gợi ý loại biểu đồ/hình ảnh cho từng slide',
      'Tiết kiệm 80% thời gian ngồi nhìn màn hình trắng xóa không biết bắt đầu vẽ slide từ đâu'
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Xác định mục tiêu buổi thuyết trình',
        description: 'Bạn muốn Sếp duyệt ngân sách, duyệt tuyển thêm người, hay chỉ báo cáo cập nhật tiến độ?',
        proTip: 'Mục tiêu càng rõ ràng thì kết bài (Slide Call to Action) càng thuyết phục.'
      },
      {
        stepNumber: 2,
        title: 'Điền form chi tiết đề bài',
        description: 'Nhập thông tin đề xuất và thời lượng dự kiến trình bày (ví dụ: 15 phút).',
        proTip: 'Luôn chuẩn bị tâm lý Ban Giám đốc chỉ có 10-15 phút để nghe phần chính.'
      },
      {
        stepNumber: 3,
        title: 'Ráp vào PowerPoint / Canva',
        description: 'Dùng dàn ý chi tiết từng slide để điền vào template slide có sẵn của công ty.',
        proTip: 'Áp dụng quy tắc: 1 slide chỉ truyền tải 1 thông điệp duy nhất.'
      }
    ],
    promptTemplate: {
      templateText: `Bạn là Chuyên gia tư vấn chiến lược cao cấp (Management Consultant). Tôi cần chuẩn bị một bộ Slide thuyết trình gồm khoảng {slide_count} slides để báo cáo cho: {audience}.

Thông tin dự án / báo cáo:
- Tên đề án: {project_name}
- Mục tiêu chính của buổi họp: {core_goal}
- Bối cảnh & Thực trạng hiện tại: {current_situation}
- Đề xuất chính & Ngân sách yêu cầu: {proposal_budget}
- Thời lượng trình bày: {duration}

Hãy thiết kế chi tiết từng Slide theo cấu trúc logic thuyết phục, với định dạng cho MỖI SLIDE gồm:
- Slide [Số]: [Tiêu đề hành động - Action Title (viết theo dạng câu khẳng định giá trị)]
- Mục tiêu slide: Cần khán giả nắm được gì sau khi nhìn slide này?
- Bố cục nội dung chính (Key Bullet Points, tối đa 3-4 ý)
- Gợi ý Visual/Biểu đồ: Nên dùng biểu đồ cột, sơ đồ quy trình hay hình ảnh gì để minh họa trực quan?
- Gợi ý câu nói mở đầu của người thuyết trình (Speaker Notes ngắn 1 câu).`,
      variables: [
        {
          id: 'slide_count',
          label: 'Số lượng Slide mong muốn',
          type: 'select',
          defaultValue: '10 Slides (Chuẩn 15 phút thuyết trình)',
          options: [
            { label: '5 Slides (Pitch ngắn 5 phút)', value: '5 Slides' },
            { label: '10 Slides (Chuẩn 15 phút thuyết trình)', value: '10 Slides' },
            { label: '15 Slides (Báo cáo chuyên sâu 30 phút)', value: '15 Slides' }
          ]
        },
        {
          id: 'audience',
          label: 'Đối tượng người nghe',
          type: 'text',
          defaultValue: 'Ban Tổng Giám đốc & Hội đồng Quản trị',
          placeholder: 'Ví dụ: Sếp trực tiếp, Khách hàng tiềm năng'
        },
        {
          id: 'project_name',
          label: 'Tên đề án / Báo cáo',
          type: 'text',
          defaultValue: 'Đề xuất ứng dụng AI tự động hóa chăm sóc khách hàng và vận hành nội bộ',
          placeholder: 'Tên dự án hoặc chiến dịch'
        },
        {
          id: 'core_goal',
          label: 'Mục tiêu cốt lõi cần đạt được',
          type: 'textarea',
          defaultValue: 'Thuyết phục Ban Giám đốc phê duyệt ngân sách thử nghiệm 150 triệu và thành lập đội ngũ Pilot trong 3 tháng.',
          placeholder: 'Mục tiêu cụ thể bạn muốn đạt được'
        },
        {
          id: 'current_situation',
          label: 'Thực trạng & Nỗi đau hiện tại',
          type: 'textarea',
          defaultValue: 'Nhân sự CSKH quá tải, thời gian phản hồi khách ban đêm chậm (trung bình 4 tiếng), tỷ lệ rớt đơn cao 25%.',
          placeholder: 'Thực trạng cần giải quyết'
        },
        {
          id: 'proposal_budget',
          label: 'Đề xuất giải pháp & Dự toán',
          type: 'text',
          defaultValue: 'Tích hợp AI chatbot đa kênh + đào tạo nhân sự, chi phí 150 triệu, ROI ước tính hòa vốn sau 4 tháng.',
          placeholder: 'Giải pháp và chi phí'
        },
        {
          id: 'duration',
          label: 'Thời lượng thuyết trình',
          type: 'text',
          defaultValue: '15 phút trình bày + 10 phút hỏi đáp (Q&A)',
          placeholder: 'Ví dụ: 15 phút'
        }
      ],
      sampleOutput: `Slide 1: Tiêu đề đề án & Tầm nhìn chuyển đổi số...`
    },
    beforeAfter: {
      context: 'Thuyết trình xin ngân sách thử nghiệm dự án mới',
      before: 'Chi chít chữ trên slide, nói vòng vo 20 phút Sếp vẫn hỏi "Tóm lại em cần bao nhiêu tiền và bao giờ có kết quả?".',
      after: '10 slides mạch lạc với action titles rõ ràng, Sếp gật đầu duyệt ngay ngân sách trong buổi họp.'
    },
    commonMistakes: [
      'Đặt tiêu đề slide chung chung như "Thực trạng", "Giải pháp" thay vì tiêu đề hành động có giá trị kết luận.',
      'Nhồi nhét quá 6 dòng chữ trên 1 slide làm người nghe mất tập trung.'
    ],
    copyCount: 1210,
    likesCount: 530,
    isFeatured: true
  },
  {
    id: 'uc-5',
    slug: 'soan-jd-tuyen-dung-va-cau-hoi-star',
    title: 'Soạn Bản Mô Tả Công Việc (JD) Thu Hút & Bộ Câu Hỏi Phỏng Vấn STAR',
    categoryId: 'cat-2',
    categorySlug: 'nhan-su-tuyen-dung',
    summary: 'Tạo JD chuyên nghiệp không sáo rỗng kèm bộ câu hỏi tình huống theo phương pháp STAR (Situation - Task - Action - Result) giúp đánh giá chuẩn xác năng lực ứng viên.',
    targetTool: 'Claude',
    difficulty: 'Cơ bản',
    estimatedTime: '3 phút',
    tags: ['Tuyển dụng', 'HR', 'JD', 'Phỏng vấn', 'Phương pháp STAR'],
    benefits: [
      'JD hấp dẫn, nêu rõ cơ hội phát triển và quyền lợi thay vì chỉ đòi hỏi',
      'Có sẵn thang điểm và dấu hiệu nhận biết ứng viên nói thật hay nói dối khi trả lời phỏng vấn',
      'Định hình chuẩn chân dung ứng viên (Candidate Persona) cho các phòng ban'
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Nắm yêu cầu từ Trưởng bộ phận',
        description: 'Vị trí này vào công ty sẽ phải gánh vác 3 việc cụ thể nào nhất?',
        proTip: 'Đừng copy JD trên mạng, hãy tập trung vào bài toán thực tế vị trí đó cần giải quyết.'
      },
      {
        stepNumber: 2,
        title: 'Tùy biến form và lấy bộ câu hỏi',
        description: 'Điền mức lương, cấp bậc và văn hóa công ty vào form bên dưới.',
        proTip: 'Phương pháp STAR giúp loại bỏ các câu trả lời lý thuyết suông.'
      },
      {
        stepNumber: 3,
        title: 'Áp dụng vào buổi phỏng vấn',
        description: 'Dùng trực tiếp bộ câu hỏi để ghi chú và chấm điểm ứng viên.',
        proTip: 'Luôn hỏi sâu vào chữ A (Action - Cụ thể bạn đã làm gì, không phải team bạn làm gì).'
      }
    ],
    promptTemplate: {
      templateText: `Bạn là Chuyên gia Tuyển dụng & Phát triển nhân tài cấp cao (Talent Acquisition Specialist). Tôi cần tuyển dụng nhân sự cho vị trí sau:

- Vị trí tuyển dụng: {job_title}
- Phòng ban / Ngành nghề: {department}
- Cấp bậc: {level}
- Yêu cầu kinh nghiệm: {experience}
- Mức lương / Đãi ngộ: {salary_range}
- 3 nhiệm vụ quan trọng nhất cần hoàn thành trong 6 tháng đầu: {key_tasks}
- Văn hóa & Môi trường làm việc: {company_culture}

Hãy tạo giúp tôi:
PHẦN 1: BẢN MÔ TẢ CÔNG VIỆC (JOB DESCRIPTION - JD)
- Tiêu đề tuyển dụng thu hút ứng viên chất lượng cao.
- Giới thiệu công ty ngắn gọn truyền cảm hứng.
- Trách nhiệm chính (viết theo định hướng kết quả đạt được, không chỉ là danh sách việc lặt vặt).
- Yêu cầu ứng viên (phân biệt rõ: Bắt buộc phải có vs Điểm cộng ưu tiên).
- Quyền lợi & Phúc lợi hấp dẫn.

PHẦN 2: BỘ CÂU HỎI PHỎNG VẤN THEO MÔ HÌNH STAR
- 04 câu hỏi phỏng vấn theo phương pháp STAR tương ứng với 4 kỹ năng cốt lõi của vị trí này.
- Với mỗi câu hỏi, nêu rõ: (1) Mục đích câu hỏi, (2) Dấu hiệu câu trả lời xuất sắc (Green Flag), (3) Dấu hiệu câu trả lời kém/ngụy tạo (Red Flag).`,
      variables: [
        {
          id: 'job_title',
          label: 'Vị trí tuyển dụng',
          type: 'text',
          defaultValue: 'Chuyên viên Digital Marketing (Lead Generation)',
          placeholder: 'Ví dụ: Kế toán tổng hợp, Senior Backend Engineer'
        },
        {
          id: 'department',
          label: 'Phòng ban / Ngành',
          type: 'text',
          defaultValue: 'Phòng Marketing - Ngành Thương mại điện tử B2B',
          placeholder: 'Ví dụ: Phòng Tài chính - Kế toán'
        },
        {
          id: 'level',
          label: 'Cấp bậc',
          type: 'select',
          defaultValue: 'Chuyên viên (Middle - 2 đến 3 năm kinh nghiệm)',
          options: [
            { label: 'Thực tập sinh / Mới ra trường (Intern / Junior)', value: 'Junior / Intern' },
            { label: 'Chuyên viên (Middle - 2 đến 3 năm kinh nghiệm)', value: 'Middle' },
            { label: 'Chuyên viên cao cấp / Trưởng nhóm (Senior / Team Lead)', value: 'Senior / Lead' }
          ]
        },
        {
          id: 'salary_range',
          label: 'Mức lương dự kiến',
          type: 'text',
          defaultValue: '15.000.000 - 22.000.000 VNĐ + Thưởng KPI theo tháng',
          placeholder: 'Ví dụ: 15 - 20 triệu'
        },
        {
          id: 'key_tasks',
          label: '3 nhiệm vụ then chốt cần làm',
          type: 'textarea',
          defaultValue: 'Tối ưu chi phí quảng cáo Facebook/Google, sản xuất nội dung bài viết chuyển đổi cao, quản lý hệ thống email tự động.',
          placeholder: '3 bài toán ứng viên cần giải quyết'
        },
        {
          id: 'company_culture',
          label: 'Văn hóa công ty',
          type: 'text',
          defaultValue: 'Trẻ trung, thẳng thắn, đo lường bằng số liệu thực tế, khuyến khích thử nghiệm cái mới',
          placeholder: 'Văn hóa và phong cách làm việc'
        }
      ],
      sampleOutput: `## THÔNG BÁO TUYỂN DỤNG: CHUYÊN VIÊN DIGITAL MARKETING...`
    },
    beforeAfter: {
      context: 'Viết JD và phỏng vấn vị trí Marketing',
      before: 'Copy JD mẫu trên mạng với các gạch đầu dòng sáo rỗng "chăm chỉ, chịu khó" -> nhận về 100 CV không liên quan.',
      after: 'JD sắc nét thể hiện đúng văn hóa, bộ câu hỏi STAR giúp nhận diện ứng viên thực chiến chỉ sau 30 phút phỏng vấn.'
    },
    commonMistakes: [
      'Hỏi các câu hỏi đóng Có/Không khiến ứng viên trả lời theo khuôn mẫu.',
      'Đưa ra quá nhiều yêu cầu không thực tế so với mức ngân sách lương.'
    ],
    copyCount: 890,
    likesCount: 395,
    isFeatured: false
  },
  {
    id: 'uc-6',
    slug: 'viet-bai-linkedin-thought-leadership',
    title: 'Viết Bài LinkedIn Chuẩn Giọng Điệu Chuyên Gia & Thu Hút Tương Tác',
    categoryId: 'cat-3',
    categorySlug: 'marketing-truyen-thong',
    summary: 'Biến một trải nghiệm làm việc hoặc bài học thất bại thành bài viết LinkedIn có chiều sâu, mở đầu giữ chân người đọc (hook), bố cục thoáng mắt và kêu gọi thảo luận văn minh.',
    targetTool: 'ChatGPT',
    difficulty: 'Cơ bản',
    estimatedTime: '2 phút',
    tags: ['LinkedIn', 'Personal Branding', 'Content', 'Copywriting', 'Mạng xã hội'],
    benefits: [
      'Hook mở đầu cuốn hút, kích thích người đọc nhấn "Xem thêm" (See more)',
      'Không bị cảm giác tự phụ, khoe mẽ mà tập trung vào chia sẻ giá trị cho cộng đồng',
      'Được định dạng ngắt dòng chuẩn thị giác di động của người dùng LinkedIn'
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Chọn 1 câu chuyện hoặc góc nhìn cá nhân',
        description: 'Một sai lầm bạn từng mắc phải và bài học rút ra, hoặc một mẹo nghề nghiệp hữu ích.',
        proTip: 'Bài viết có yếu tố "thừa nhận sai lầm và cách vượt qua" luôn đạt tương tác cao gấp 3 lần bài khoe thành tích.'
      },
      {
        stepNumber: 2,
        title: 'Tùy chỉnh thông điệp trong form',
        description: 'Điền bài học đắt giá nhất bạn muốn gửi gắm.',
        proTip: 'Chọn giọng điệu thẳng thắn, giản dị như đang chia sẻ với một người đồng nghiệp thân thiết.'
      },
      {
        stepNumber: 3,
        title: 'Đăng bài và phản hồi bình luận',
        description: 'Đăng vào khung giờ vàng (8h-9h sáng hoặc 11h30-12h30 trưa).',
        proTip: 'Trả lời tất cả các bình luận trong 1 giờ đầu tiên để thuật toán LinkedIn đẩy bài lên.'
      }
    ],
    promptTemplate: {
      templateText: `Bạn là Chuyên gia Ghostwriter hàng đầu cho các Nhà sáng lập và Lãnh đạo trên LinkedIn. Hãy viết giúp tôi một bài đăng LinkedIn chất lượng cao:

- Chủ đề bài viết: {topic}
- Câu chuyện / Bối cảnh thực tế: {story_context}
- Bài học đắt giá rút ra: {core_lesson}
- Đối tượng độc giả mục tiêu: {target_audience}
- Giọng điệu (Tone): {tone_style}

Quy chuẩn bài viết LinkedIn chuẩn Viral:
1. Câu Hook mở đầu (1-2 dòng đầu tiên): Cực kỳ kích thích sự tò mò, phá vỡ định kiến hoặc nêu ra một nghịch lý thực tế, khiến người đọc phải bấm nút "...xem thêm".
2. Bố cục thân bài: Ngắt câu ngắn, xuống dòng thoáng mắt, dùng dấu gạch đầu dòng tinh tế, dễ đọc lướt trên màn hình điện thoại.
3. Phần kết: Đưa ra 1 câu hỏi mở thông minh để kích thích độc giả để lại bình luận chia sẻ góc nhìn của họ.
4. Gợi ý 3-5 Hashtags phù hợp ngành nghề.`,
      variables: [
        {
          id: 'topic',
          label: 'Chủ đề bài viết',
          type: 'text',
          defaultValue: 'Sai lầm lớn nhất của tôi khi bắt đầu quản lý đội nhóm lần đầu tiên',
          placeholder: 'Ví dụ: Bài học quản lý dòng tiền, Cách từ chối việc quá tải'
        },
        {
          id: 'story_context',
          label: 'Câu chuyện hoặc bối cảnh thực tế',
          type: 'textarea',
          defaultValue: '3 năm trước khi mới được lên chức Lead, tôi cố làm hết mọi việc vì sợ nhân viên làm sai. Kết quả là tôi thức đến 2h sáng mỗi ngày còn team thì thụ động và không phát triển được.',
          placeholder: 'Mô tả ngắn sự việc đã xảy ra'
        },
        {
          id: 'core_lesson',
          label: 'Bài học đắt giá rút ra',
          type: 'textarea',
          defaultValue: 'Nhiệm vụ của người quản lý không phải là trở thành người giỏi nhất trong phòng, mà là tạo môi trường an toàn để nhân viên dám làm và chịu trách nhiệm.',
          placeholder: 'Thông điệp cốt lõi'
        },
        {
          id: 'target_audience',
          label: 'Độc giả mục tiêu',
          type: 'text',
          defaultValue: 'Các bạn trẻ đang làm Team Leader, Quản lý cấp trung và những người đang phấn đấu thăng tiến',
          placeholder: 'Đối tượng bạn muốn tiếp cận'
        },
        {
          id: 'tone_style',
          label: 'Phong cách & Giọng điệu',
          type: 'select',
          defaultValue: 'Khiêm tốn, chân thành, đúc kết thực chiến không giáo điều',
          options: [
            { label: 'Chân thành, truyền cảm hứng', value: 'Khiêm tốn, chân thành, đúc kết thực chiến không giáo điều' },
            { label: 'Thẳng thắn, phản biện tư duy cũ', value: 'Thẳng thắn, tư duy phản biện sắc bén, bóc tách thực tế' },
            { label: 'Chuyên gia phân tích dữ liệu', value: 'Khách quan, logic, dẫn chứng số liệu rõ ràng' }
          ]
        }
      ],
      sampleOutput: `Tôi từng nghĩ làm sếp nghĩa là phải biết hết mọi câu trả lời...`
    },
    beforeAfter: {
      context: 'Xây dựng thương hiệu cá nhân trên LinkedIn',
      before: 'Viết bài dài lê thê không xuống dòng, kể lể chung chung -> nhận được 2 lượt like từ người quen.',
      after: 'Bài viết có hook lôi cuốn, câu ngắn dễ đọc -> nhận hơn 250 likes, 40 bình luận chất lượng và 3 lời mời kết nối hợp tác.'
    },
    commonMistakes: [
      'Gắn quá nhiều hashtag (chỉ nên gắn 3-5 thẻ liên quan nhất).',
      'Chèn link ra ngoài ngay trong thân bài (thuật toán LinkedIn bóp tương tác link ngoài, nên để dưới comment).'
    ],
    copyCount: 1640,
    likesCount: 610,
    isFeatured: true
  }
];
