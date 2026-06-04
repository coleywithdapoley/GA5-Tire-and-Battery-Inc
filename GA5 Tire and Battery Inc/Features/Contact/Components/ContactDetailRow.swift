//
//  ContactDetailRow.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct ContactDetailRow: View {
    let systemImageName: String
    let title: String
    let value: String
    var action: (() -> Void)?

    var body: some View {
        InfoRow(
            systemImageName: systemImageName,
            title: title,
            value: value,
            action: action
        )
    }
}

#Preview {
    ContactDetailRow(
        systemImageName: "phone.fill",
        title: "Phone",
        value: BusinessConfig.phone
    )
    .padding()
}
